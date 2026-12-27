package io.github.andoryu07.badhq.widget;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ArrayAdapter;
import android.widget.ImageView;
import android.widget.ListView;
import android.widget.TextView;
import io.github.andoryu07.badhq.MainActivity;
import io.github.andoryu07.badhq.R;

/** Asks which habit a new single-habit widget should show. */
public class HabitWidgetPicker extends Activity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        int id = getIntent().getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        Intent result = new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id);
        setResult(RESULT_CANCELED, result);
        if (id == AppWidgetManager.INVALID_APPWIDGET_ID) {
            finish();
            return;
        }

        setContentView(R.layout.widget_picker);
        WidgetStore.Snapshot data = WidgetStore.load(this);
        ListView list = findViewById(R.id.picker_list);
        list.setEmptyView(findViewById(R.id.picker_empty));
        list.setAdapter(
            new ArrayAdapter<WidgetStore.Habit>(this, R.layout.widget_picker_row, R.id.picker_name, data.habits) {
                @Override
                public View getView(int position, View convertView, ViewGroup parent) {
                    View row = super.getView(position, convertView, parent);
                    WidgetStore.Habit habit = data.habits.get(position);
                    row.<TextView>findViewById(R.id.picker_name).setText(habit.name);
                    row.<ImageView>findViewById(R.id.picker_badge).setImageBitmap(habit.badge);
                    return row;
                }
            }
        );
        list.setOnItemClickListener((parent, view, position, rowId) -> {
            WidgetStore.setHabitFor(this, id, data.habits.get(position).id);
            Widgets.refresh(this);
            setResult(RESULT_OK, result);
            finish();
        });
        findViewById(R.id.picker_open).setOnClickListener(v -> {
            startActivity(new Intent(this, MainActivity.class));
            finish();
        });
    }
}
