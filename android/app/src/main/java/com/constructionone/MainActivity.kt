package com.constructionone

import android.content.Intent
import android.content.IntentSender
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate

import com.google.android.gms.common.api.ResolvableApiException
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.LocationSettingsRequest
import com.google.android.gms.location.Priority


import android.speech.RecognizerIntent
import com.facebook.react.modules.core.DeviceEventManagerModule
import android.app.Activity

class MainActivity : ReactActivity() {

  override fun getMainComponentName(): String = "constructionone"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)

  fun promptEnableGps() {

      val locationRequest = LocationRequest.Builder(
          Priority.PRIORITY_HIGH_ACCURACY,
          1000L
      ).build()

      val builder = LocationSettingsRequest.Builder()
          .addLocationRequest(locationRequest)

      val client = LocationServices.getSettingsClient(this)
      val task = client.checkLocationSettings(builder.build())

      task.addOnFailureListener { exception ->
          if (exception is ResolvableApiException) {
              try {
                  exception.startResolutionForResult(this, 999)
              } catch (e: IntentSender.SendIntentException) {
                  e.printStackTrace()
              }
          }
      }
  }

  override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
      try {
          super.onActivityResult(requestCode, resultCode, data)
      } catch (e: Exception) {
          // Safety for MIUI/Redmi specific lifecycle crashes during intent return
          e.printStackTrace()
      }
  }

  private val reactContext get() = reactNativeHost.reactInstanceManager.currentReactContext
}