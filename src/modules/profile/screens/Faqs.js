import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'

const Faqs = () => {
  return (
    <MainView topSafe bottomSafe>
      <CustomHeader title="FAQs" showBack />
      <Text>Faqs</Text>
    </MainView>
  )
}

export default Faqs

const styles = StyleSheet.create({})