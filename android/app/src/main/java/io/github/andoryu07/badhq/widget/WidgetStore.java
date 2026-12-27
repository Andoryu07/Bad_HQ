package io.github.andoryu07.badhq.widget;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.util.Base64;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** The copy of the habits that the web app hands over for the widgets to draw. */
final class WidgetStore {

    static final class Habit {

        String id;
        String name;
        int color;
        long start;
        Bitmap badge;
    }

    static final class Snapshot {

        final List<Habit> habits = new ArrayList<>();
        long[] milestones = new long[0];
        String[] labels = new String[0];

        Habit find(String id) {
            for (Habit h : habits) if (h.id.equals(id)) return h;
            return null;
        }
    }

    private static final String PREFS = "badhq_widgets";
    private static final String KEY_DATA = "data";
    private static final String KEY_WIDGET = "widget_";

    private WidgetStore() {}

    private static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static void save(Context context, String json) {
        prefs(context).edit().putString(KEY_DATA, json).apply();
    }

    static Snapshot load(Context context) {
        Snapshot out = new Snapshot();
        String json = prefs(context).getString(KEY_DATA, null);
        if (json == null) return out;
        try {
            JSONObject data = new JSONObject(json);
            JSONArray steps = data.getJSONArray("milestones");
            long[] milestones = new long[steps.length()];
            String[] labels = new String[steps.length()];
            for (int i = 0; i < steps.length(); i++) {
                milestones[i] = steps.getJSONObject(i).getLong("ms");
                labels[i] = steps.getJSONObject(i).getString("label");
            }
            JSONArray habits = data.getJSONArray("habits");
            for (int i = 0; i < habits.length(); i++) {
                JSONObject o = habits.getJSONObject(i);
                Habit h = new Habit();
                h.id = o.getString("id");
                h.name = o.getString("name");
                h.start = o.getLong("start");
                h.color = parseColor(o.optString("color"));
                h.badge = decode(o.optString("badge"));
                out.habits.add(h);
            }
            out.milestones = milestones;
            out.labels = labels;
        } catch (JSONException e) {
            return new Snapshot();
        }
        return out;
    }

    private static int parseColor(String value) {
        try {
            return Color.parseColor(value);
        } catch (RuntimeException e) {
            return Color.parseColor("#C6F432");
        }
    }

    private static Bitmap decode(String base64) {
        if (base64.isEmpty()) return null;
        try {
            byte[] bytes = Base64.decode(base64, Base64.DEFAULT);
            return BitmapFactory.decodeByteArray(bytes, 0, bytes.length);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    // Which habit each placed single-habit widget shows.

    static void setHabitFor(Context context, int widgetId, String habitId) {
        prefs(context).edit().putString(KEY_WIDGET + widgetId, habitId).apply();
    }

    static String habitFor(Context context, int widgetId) {
        return prefs(context).getString(KEY_WIDGET + widgetId, null);
    }

    static void forget(Context context, int[] widgetIds) {
        SharedPreferences.Editor editor = prefs(context).edit();
        for (int id : widgetIds) editor.remove(KEY_WIDGET + id);
        editor.apply();
    }

    static void remap(Context context, int[] oldIds, int[] newIds) {
        String[] habits = new String[oldIds.length];
        for (int i = 0; i < oldIds.length; i++) habits[i] = habitFor(context, oldIds[i]);
        forget(context, oldIds);
        for (int i = 0; i < newIds.length; i++) if (habits[i] != null) setHabitFor(context, newIds[i], habits[i]);
    }
}
