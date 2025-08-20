import android.widget.Toast;

import io.dcloud.feature.uniapp.annotation.UniJSMethod;
import io.dcloud.feature.uniapp.common.UniModule;

public class AClass extends UniModule {
    @UniJSMethod
    public void showToast(String message) {
        Toast.makeText(mUniSDKInstance.getContext(), message,Toast.LENGTH_SHORT).show();
    }
}
