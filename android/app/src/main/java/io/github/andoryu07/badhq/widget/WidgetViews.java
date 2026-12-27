package io.github.andoryu07.badhq.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;
import io.github.andoryu07.badhq.MainActivity;
import io.github.andoryu07.badhq.R;

/** Builds the views shown on the home screen. */
final class WidgetViews {

    private static final int INK = 0xFF141210;

    // Sizes below are in dp at normal text size; see textDp().
    /** Narrower than this: whole hours instead of a ticking clock next to the days. */
    private static final int NARROW = 164;
    /** Narrower than this: only the days fit. */
    private static final int TINY = 125;
    /** Lower than this: smaller text and padding. */
    private static final int SHORT = 128;
    /** Lower than this: no room for the caption under the bar. */
    private static final int FLAT = 98;

    private WidgetViews() {}

    // ---------- Single habit ----------

    static RemoteViews habit(Context context, AppWidgetManager manager, int widgetId, WidgetStore.Snapshot data) {
        WidgetStore.Habit habit = data.find(WidgetStore.habitFor(context, widgetId));
        if (habit == null) return missingHabit(context, widgetId);

        int width = widthDp(manager, widgetId, 160);
        int textWidth = textDp(context, width);
        int textHeight = textDp(context, heightDp(manager, widgetId, 150));
        boolean compact = textHeight < SHORT;
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_habit);
        views.setInt(R.id.widget_shadow, "setColorFilter", habit.color);
        fill(context, views, habit, data, width - 32, textWidth, compact ? 20 : 26);
        views.setViewVisibility(R.id.widget_caption, textHeight < FLAT ? View.GONE : View.VISIBLE);
        int side = px(context, 14);
        int edge = px(context, compact ? 3 : 8);
        views.setViewPadding(R.id.widget_body, side, edge, side, edge);
        views.setOnClickPendingIntent(R.id.widget_root, openHabit(context, habit.id));
        return views;
    }

    private static RemoteViews missingHabit(Context context, int widgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_message);
        views.setTextViewText(R.id.widget_message, context.getString(R.string.widget_pick_again));
        Intent pick = new Intent(context, HabitWidgetPicker.class)
            .setData(Uri.parse("badhq://pick/" + widgetId))
            .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        views.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(context, 0, pick, immutable()));
        return views;
    }

    // ---------- All habits ----------

    static RemoteViews overview(Context context, int widgetId, WidgetStore.Snapshot data) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_overview);
        views.setTextViewText(R.id.widget_count, context.getString(R.string.widget_locked_up, data.habits.size()));
        views.setRemoteAdapter(
            R.id.widget_list,
            new Intent(context, OverviewWidgetService.class)
                .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId)
                .setData(Uri.parse("badhq://overview/" + widgetId))
        );
        views.setEmptyView(R.id.widget_list, R.id.widget_empty);

        Intent open = new Intent(context, MainActivity.class);
        views.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(context, 0, open, immutable()));
        // Rows fill in their own habit link, so this one has to stay mutable.
        Intent row = new Intent(Intent.ACTION_VIEW).setClass(context, MainActivity.class);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
        views.setPendingIntentTemplate(R.id.widget_list, PendingIntent.getActivity(context, 1, row, flags));
        return views;
    }

    static RemoteViews overviewRow(Context context, WidgetStore.Habit habit, WidgetStore.Snapshot data, int widgetWidth) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_overview_row);
        // The name shares the line with the clock here, so there is less room for it.
        fill(context, views, habit, data, widgetWidth - 76, textDp(context, widgetWidth) - 90, 17);
        views.setOnClickFillInIntent(R.id.widget_row, new Intent().setData(habitUri(habit.id)));
        return views;
    }

    // ---------- Shared pieces ----------

    /** Name, icon, running clock and progress bar: the same ids are used in both layouts. */
    private static void fill(
        Context context,
        RemoteViews views,
        WidgetStore.Habit habit,
        WidgetStore.Snapshot data,
        int barWidth,
        int textWidth,
        int bigText
    ) {
        long elapsed = WidgetMath.elapsed(habit.start, System.currentTimeMillis());
        long days = WidgetMath.days(elapsed);
        long intoDay = elapsed % WidgetMath.DAY;

        views.setTextViewText(R.id.widget_name, habit.name);
        if (habit.badge != null) views.setImageViewBitmap(R.id.widget_badge, habit.badge);

        // Whole days are plain text; the rest is a clock the phone ticks by itself.
        boolean showClock = days == 0 || textWidth >= NARROW + (days >= 1000 ? 16 : 0);
        boolean showHours = !showClock && textWidth >= TINY;
        views.setViewVisibility(R.id.widget_days, days > 0 ? View.VISIBLE : View.GONE);
        views.setTextViewText(R.id.widget_days, context.getString(R.string.widget_days, days));
        views.setTextViewTextSize(R.id.widget_days, TypedValue.COMPLEX_UNIT_SP, bigText);
        views.setViewVisibility(R.id.widget_hours, showHours ? View.VISIBLE : View.GONE);
        views.setTextViewText(R.id.widget_hours, context.getString(R.string.widget_hours, intoDay / WidgetMath.HOUR));
        views.setViewVisibility(R.id.widget_clock, showClock ? View.VISIBLE : View.GONE);
        views.setChronometer(R.id.widget_clock, SystemClock.elapsedRealtime() - intoDay, null, showClock);
        views.setTextViewTextSize(R.id.widget_clock, TypedValue.COMPLEX_UNIT_SP, days > 0 ? bigText * 0.55f : bigText);

        float progress = WidgetMath.progress(elapsed, data.milestones);
        int level = WidgetMath.level(elapsed, data.milestones);
        String percent = context.getString(R.string.widget_percent, (int) (progress * 100));
        String next = level < data.labels.length
            ? context.getString(R.string.widget_next, data.labels[level])
            : context.getString(R.string.widget_all_cleared);
        views.setImageViewBitmap(R.id.widget_bar, bar(context, barWidth, progress, habit.color));
        views.setContentDescription(R.id.widget_bar, next + ", " + percent);
        views.setTextViewText(R.id.widget_next, next);
        views.setTextViewText(R.id.widget_percent, percent);
    }

    /** The hatched fill of the in-app progress bar. The track behind it is a drawable. */
    private static Bitmap bar(Context context, int widthDp, float progress, int color) {
        float dp = context.getResources().getDisplayMetrics().density;
        int w = Math.max(1, Math.round(Math.max(widthDp, 40) * dp));
        int h = Math.max(1, Math.round(8 * dp));
        Bitmap bitmap = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        float end = w * Math.max(0, Math.min(1, progress));
        if (end < 1) return bitmap;

        Canvas canvas = new Canvas(bitmap);
        Path pill = new Path();
        pill.addRoundRect(new RectF(0, 0, w, h), h / 2f, h / 2f, Path.Direction.CW);
        canvas.clipPath(pill);
        canvas.clipRect(0, 0, end, h);
        canvas.drawColor(color);

        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        paint.setColor(0x33000000);
        paint.setStrokeWidth(2.2f * dp);
        for (float x = 0; x < end + h; x += 7 * dp) canvas.drawLine(x - h, h, x, 0, paint);
        if (progress < 1) {
            paint.setColor(INK);
            canvas.drawRect(end - 1.5f * dp, 0, end, h, paint);
        }
        return bitmap;
    }

    // In portrait a widget is as wide as its minimum width and as tall as its maximum height.

    static int widthDp(AppWidgetManager manager, int widgetId, int fallback) {
        return option(manager, widgetId, AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, fallback);
    }

    private static int heightDp(AppWidgetManager manager, int widgetId, int fallback) {
        return option(manager, widgetId, AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, fallback);
    }

    private static int option(AppWidgetManager manager, int widgetId, String key, int fallback) {
        Bundle options = manager.getAppWidgetOptions(widgetId);
        int value = options == null ? 0 : options.getInt(key, 0);
        return value > 0 ? value : fallback;
    }

    /** A size as text experiences it: larger system text leaves less room. */
    private static int textDp(Context context, int dp) {
        return Math.round(dp / context.getResources().getConfiguration().fontScale);
    }

    private static int px(Context context, int dp) {
        return Math.round(dp * context.getResources().getDisplayMetrics().density);
    }

    private static Uri habitUri(String habitId) {
        return new Uri.Builder().scheme("badhq").authority("habit").appendPath(habitId).build();
    }

    private static PendingIntent openHabit(Context context, String habitId) {
        Intent open = new Intent(Intent.ACTION_VIEW, habitUri(habitId), context, MainActivity.class);
        return PendingIntent.getActivity(context, 0, open, immutable());
    }

    private static int immutable() {
        return PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
    }
}
