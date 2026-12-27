package io.github.andoryu07.badhq.widget;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import io.github.andoryu07.badhq.R;

/** Redraws every placed widget and plans the next redraw. */
public final class Widgets {

    static final String ACTION_REFRESH = "io.github.andoryu07.badhq.REFRESH_WIDGETS";

    private Widgets() {}

    /** Called by the app whenever habits change. */
    public static void sync(Context context, String json) {
        WidgetStore.save(context, json);
        refresh(context);
    }

    @SuppressWarnings("deprecation") // the replacement needs Android 12
    static void refresh(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] habitIds = manager.getAppWidgetIds(new ComponentName(context, HabitWidget.class));
        int[] overviewIds = manager.getAppWidgetIds(new ComponentName(context, OverviewWidget.class));
        WidgetStore.Snapshot data = WidgetStore.load(context);

        for (int id : habitIds) manager.updateAppWidget(id, WidgetViews.habit(context, manager, id, data));
        for (int id : overviewIds) manager.updateAppWidget(id, WidgetViews.overview(context, id, data));
        if (overviewIds.length > 0) manager.notifyAppWidgetViewDataChanged(overviewIds, R.id.widget_list);

        schedule(context, data, habitIds.length + overviewIds.length > 0);
    }

    /** RTC (not RTC_WAKEUP): waits until the phone is awake anyway, so it costs no battery. */
    private static void schedule(Context context, WidgetStore.Snapshot data, boolean placed) {
        AlarmManager alarms = context.getSystemService(AlarmManager.class);
        Intent intent = new Intent(context, HabitWidget.class).setAction(ACTION_REFRESH);
        PendingIntent refresh = PendingIntent.getBroadcast(
            context,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        if (!placed || data.habits.isEmpty()) {
            alarms.cancel(refresh);
            return;
        }
        long now = System.currentTimeMillis();
        long at = Long.MAX_VALUE;
        for (WidgetStore.Habit h : data.habits) at = Math.min(at, WidgetMath.nextRefresh(h.start, now, data.milestones));
        alarms.set(AlarmManager.RTC, at, refresh);
    }
}
