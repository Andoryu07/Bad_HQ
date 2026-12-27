package io.github.andoryu07.badhq;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import io.github.andoryu07.badhq.widget.Widgets;

/** Lets the web app (src/widgets.js) pass its habits to the home screen widgets. */
@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridgePlugin extends Plugin {

    @PluginMethod
    public void sync(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("Missing data");
            return;
        }
        Widgets.sync(getContext(), data);
        call.resolve();
    }
}
