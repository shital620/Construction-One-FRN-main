import React, { useState } from 'react'
import { View, ScrollView } from 'react-native'
import MainView from '../../../shared/components/layout/MainView'
import CustomHeader from '../../../shared/components/layout/CustomHeader'
import ProductImageSlider from '../component/ProductImageSlider'
import ProductInfoSection from '../component/ProductInfoSection'

import RelatedProducts from '../component/RelatedProducts'

import TechnicalDocsCard from '../component/TechnicalDocsCard'
import BottomCartBar from '../component/BottomCartBar'
import { Store, Zap } from 'lucide-react-native'
import CustomInfoCard from '../component/CustomInfoCard'
import { useTheme } from '../../../shared/context/ThemeContext'
import BulletInfoSection from '../component/BulletInfoSection'
import QuickSpecModal from '../component/QuickSpecModal'
import TechnicalDocsModal from '../component/TechnicalDocsModal'


const ProductDetail = () => {
    const { colors } = useTheme()
    const [showQuickSpec, setShowQuickSpec] = useState(false)
    const [showTechDocs, setShowTechDocs] = useState(false)

    return (
        <View style={{ flex: 1 }}>
            <MainView topSafe={true} bottomSafe={true}>

                <CustomHeader title="Product Detail" noShadow={true} />

                <ScrollView showsVerticalScrollIndicator={false}>
                    <ProductImageSlider />
                    <ProductInfoSection />

                    <CustomInfoCard
                        title="Ramesh Traders LLP"
                        icon={<Store size={20} color={colors.primary} />}
                    />

                    <CustomInfoCard
                        title="Quick Specification"
                        icon={<Zap size={20} color={colors.primary} />}
                        onPress={() => setShowQuickSpec(true)}
                    />
                    <RelatedProducts />
                    <BulletInfoSection
                        title="About This Product"
                        data={[
                            '53-grade OPC (Ordinary Portland Cement)',
                            'Quick setting & high early strength.',
                            'Best for RCC, beams, columns, slabs.',
                            'Low C3A content helps improve durability.',
                        ]}
                    />

                    <BulletInfoSection
                        title="Specification"
                        data={[
                            'Grade: OPC 53 (Ordinary Portland Cement).',
                            'Standard: IS 12269 compliant.',
                            'Fineness: ~300–320 m²/kg (Blaine value).',
                            'Suitable for RCC, slabs, beams, foundations.',
                        ]}
                    />
                    <TechnicalDocsCard onPress={() => setShowTechDocs(true)} />

                    <View style={{ height: 100 }} />
                </ScrollView>

            </MainView>

            <BottomCartBar />

            <QuickSpecModal
                visible={showQuickSpec}
                onClose={() => setShowQuickSpec(false)}
            />

            <TechnicalDocsModal
                visible={showTechDocs}
                onClose={() => setShowTechDocs(false)}
            />
        </View>
    )
}

export default ProductDetail
