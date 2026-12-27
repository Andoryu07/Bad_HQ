package io.github.andoryu07.badhq.widget;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.Bundle;

/** Home screen widget for one habit. */
public class HabitWidget extends AppWidgetProvider {

    @Override
    public void onReceive(Context context, Intent intent) {
        if (Widgets.ACTION_REFRESH.equals(intent.getAction())) Widgets.refresh(context);
        else super.onReceive(context, intent);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        Widgets.refresh(context);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle options) {
        Widgets.refresh(context);
    }

    @Override
    public void onDeleted(Context context, int[] ids) {
        WidgetStore.forget(context, ids);
    }

    @Override
    public void onRestored(Context context, int[] oldIds, int[] newIds) {
        WidgetStore.remap(context, oldIds, newIds);
    }
}
