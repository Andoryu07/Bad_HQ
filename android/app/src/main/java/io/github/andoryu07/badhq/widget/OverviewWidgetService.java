package io.github.andoryu07.badhq.widget;

import android.appwidget.AppWidgetManager;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import android.widget.RemoteViewsService;

/** Supplies the scrolling rows of the overview widget. */
public class OverviewWidgetService extends RemoteViewsService {

    @Override
    public RemoteViewsFactory onGetViewFactory(Intent intent) {
        int id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        return new Rows(getApplicationContext(), id);
    }

    static final class Rows implements RemoteViewsFactory {

        private final Context context;
        private final int widgetId;
        private WidgetStore.Snapshot data = new WidgetStore.Snapshot();
        private int width = 250;

        Rows(Context context, int widgetId) {
            this.context = context;
            this.widgetId = widgetId;
        }

        @Override
        public void onCreate() {}

        @Override
        public void onDataSetChanged() {
            data = WidgetStore.load(context);
            width = WidgetViews.widthDp(AppWidgetManager.getInstance(context), widgetId, 250);
        }

        @Override
        public void onDestroy() {}

        @Override
        public int getCount() {
            return data.habits.size();
        }

        @Override
        public RemoteViews getViewAt(int position) {
            if (position < 0 || position >= data.habits.size()) return null;
            return WidgetViews.overviewRow(context, data.habits.get(position), data, width);
        }

        @Override
        public RemoteViews getLoadingView() {
            return null;
        }

        @Override
        public int getViewTypeCount() {
            return 1;
        }

        @Override
        public long getItemId(int position) {
            return position < data.habits.size() ? data.habits.get(position).id.hashCode() : position;
        }

        @Override
        public boolean hasStableIds() {
            return true;
        }
    }
}
