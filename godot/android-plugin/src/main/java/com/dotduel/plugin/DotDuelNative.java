package com.dotduel.plugin;

import android.app.Activity;
import android.content.res.Configuration;
import android.os.CancellationSignal;
import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import androidx.work.Data;
import androidx.work.ExistingWorkPolicy;
import androidx.work.OneTimeWorkRequest;
import androidx.work.WorkManager;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import java.util.HashSet;
import java.util.Set;
import java.util.concurrent.TimeUnit;
import org.godotengine.godot.Godot;
import org.godotengine.godot.plugin.GodotPlugin;
import org.godotengine.godot.plugin.SignalInfo;
import org.godotengine.godot.plugin.UsedByGodot;

// What the Godot game needs from Android that GDScript can't do:
// - Google sign-in with the phone's own account picker (Credential Manager).
//   The ID token goes to Supabase (scripts/net/supa.gd, grant_type=id_token),
//   same as the React app's @capgo/capacitor-social-login did.
// - The streak reminder (StreakReminderWorker, same as the React app).
// - The system font scale, so text follows the phone's text-size setting.
// Reached from GDScript via Engine.get_singleton("DotDuelNative").
public class DotDuelNative extends GodotPlugin {
    static final String WORK_NAME = "dotduel-streak-reminder";

    public DotDuelNative(Godot godot) {
        super(godot);
    }

    @NonNull
    @Override
    public String getPluginName() {
        return "DotDuelNative";
    }

    @NonNull
    @Override
    public Set<SignalInfo> getPluginSignals() {
        Set<SignalInfo> s = new HashSet<>();
        // id token
        s.add(new SignalInfo("google_signed_in", String.class));
        // "cancelled" when the player closed the picker, else an error message
        s.add(new SignalInfo("google_failed", String.class));
        return s;
    }

    @UsedByGodot
    public void googleSignIn(String webClientId) {
        Activity activity = getActivity();
        if (activity == null) {
            emitSignal("google_failed", "no activity");
            return;
        }
        GetSignInWithGoogleOption option = new GetSignInWithGoogleOption.Builder(webClientId).build();
        GetCredentialRequest request = new GetCredentialRequest.Builder().addCredentialOption(option).build();
        CredentialManager cm = CredentialManager.create(activity);
        activity.runOnUiThread(() -> cm.getCredentialAsync(
            activity,
            request,
            new CancellationSignal(),
            ContextCompat.getMainExecutor(activity),
            new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                @Override
                public void onResult(GetCredentialResponse result) {
                    Credential c = result.getCredential();
                    if (c instanceof CustomCredential
                        && GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(c.getType())) {
                        try {
                            String token = GoogleIdTokenCredential.createFrom(c.getData()).getIdToken();
                            emitSignal("google_signed_in", token);
                        } catch (Exception e) {
                            emitSignal("google_failed", "bad token: " + e.getMessage());
                        }
                    } else {
                        emitSignal("google_failed", "unexpected credential " + c.getType());
                    }
                }

                @Override
                public void onError(@NonNull GetCredentialException e) {
                    emitSignal("google_failed",
                        e instanceof GetCredentialCancellationException ? "cancelled" : e.getClass().getSimpleName() + ": " + e.getMessage());
                }
            }));
    }

    /** Forget the chosen account, so the next sign-in shows the picker again. */
    @UsedByGodot
    public void googleSignOut() {
        Activity activity = getActivity();
        if (activity == null) return;
        CredentialManager.create(activity).clearCredentialStateAsync(
            new ClearCredentialStateRequest(),
            new CancellationSignal(),
            ContextCompat.getMainExecutor(activity),
            new CredentialManagerCallback<Void, ClearCredentialException>() {
                @Override
                public void onResult(Void r) {}

                @Override
                public void onError(@NonNull ClearCredentialException e) {}
            });
    }

    /** Times in epoch ms; see StreakReminderWorker for the other fields. */
    @UsedByGodot
    public void scheduleReminder(long at, long deadline, String day, String title, String body,
                                 String key, String url, String apikey) {
        Activity activity = getActivity();
        if (activity == null) return;
        Data data = new Data.Builder()
            .putString("day", day)
            .putLong("deadline", deadline)
            .putString("title", title)
            .putString("body", body)
            .putString("key", key)
            .putString("url", url)
            .putString("apikey", apikey)
            .build();
        long delay = Math.max(0L, at - System.currentTimeMillis());
        OneTimeWorkRequest req = new OneTimeWorkRequest.Builder(StreakReminderWorker.class)
            .setInitialDelay(delay, TimeUnit.MILLISECONDS)
            .setInputData(data)
            .build();
        WorkManager.getInstance(activity.getApplicationContext())
            .enqueueUniqueWork(WORK_NAME, ExistingWorkPolicy.REPLACE, req);
    }

    @UsedByGodot
    public void cancelReminder() {
        Activity activity = getActivity();
        if (activity == null) return;
        WorkManager.getInstance(activity.getApplicationContext()).cancelUniqueWork(WORK_NAME);
    }

    /** Back on the home menu: leave the app running in the background, like
     *  other apps do, so coming back doesn't restart the engine. */
    @UsedByGodot
    public void moveToBack() {
        Activity activity = getActivity();
        if (activity == null) return;
        activity.runOnUiThread(() -> activity.moveTaskToBack(true));
    }

    /** Android's text-size setting: 1.0 normal, up to 2.0 at the largest. */
    @UsedByGodot
    public float fontScale() {
        Activity activity = getActivity();
        if (activity == null) return 1f;
        Configuration c = activity.getResources().getConfiguration();
        return c.fontScale;
    }
}
