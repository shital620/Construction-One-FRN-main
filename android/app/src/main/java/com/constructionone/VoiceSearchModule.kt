package com.constructionone

import android.app.Activity
import android.content.Intent
import android.speech.RecognizerIntent
import com.facebook.react.bridge.*
import java.util.*

class VoiceSearchModule(private val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    private var mPromise: Promise? = null

    private val mActivityEventListener = object : BaseActivityEventListener() {
        override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
            if (requestCode == 9991) {
                if (mPromise != null) {
                    if (resultCode == Activity.RESULT_OK && data != null) {
                        val results = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)
                        if (results != null && results.isNotEmpty()) {
                            mPromise?.resolve(results[0])
                        } else {
                            mPromise?.resolve(null)
                        }
                    } else {
                        mPromise?.resolve(null)
                    }
                    mPromise = null
                }
            }
        }
    }

    init {
        reactContext.addActivityEventListener(mActivityEventListener)
    }

    override fun getName(): String {
        return "VoiceSearchModule"
    }

    @ReactMethod
    fun startSpeech(promise: Promise) {
        val activity = reactContext.currentActivity
        if (activity == null) {
            promise.reject("E_ACTIVITY_DOES_NOT_EXIST", "Activity doesn't exist")
            return
        }

        mPromise = promise

        try {
            val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-IN")
            intent.putExtra(RecognizerIntent.EXTRA_PROMPT, "Say something...")
            intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)

            activity.startActivityForResult(intent, 9991)
        } catch (e: Exception) {
            mPromise?.reject("E_FAILED_TO_START", e.message)
            mPromise = null
        }
    }
}
