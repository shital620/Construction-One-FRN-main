package com.constructionone

import android.app.Activity
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class GpsModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "GpsModule"
    }

    @ReactMethod
    fun enableGps() {

        val activity: Activity? = reactContext.currentActivity

        if (activity is MainActivity) {
            activity.promptEnableGps()
        }
    }
}