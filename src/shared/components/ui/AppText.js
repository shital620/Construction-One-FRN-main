// import React from 'react'
// import { Text } from 'react-native'
// import { useTheme } from '../../../shared/context/ThemeContext.js'
// import FONTS from '../../constant/fonts'
// import TYPOGRAPHY from '../../constant/typography.js'

// const AppText = ({
//     children,
//     variant = 'body',
//     weight = 'PoppinsRegular',
//     style
// }) => {

//     const { colors } = useTheme()

//     return (
//         <Text
//             style={[
//                 {
//                     fontSize: TYPOGRAPHY[variant],
//                     fontFamily: FONTS[weight],
//                     color: colors.textPrimary
//                 },
//                 style
//             ]}
//         >
//             {children}
//         </Text>
//     )
// }

// export default React.memo(AppText)




import React from 'react'
import { Text } from 'react-native'
import { useTheme } from '../../../shared/context/ThemeContext'
import FONTS from '../../constant/fonts'
import TYPOGRAPHY from '../../constant/typography'

const AppText = ({
    children,
    variant = 'body',              // typography size key
    weight = 'PoppinsRegular',     // font family key
    color,                         // custom color override
    align = 'left',                // text align
    numberOfLines,                 // line limit
    style,
    ...props
}) => {

    const { colors } = useTheme()

    return (
        <Text
            numberOfLines={numberOfLines}
            style={[
                {
                    fontSize: TYPOGRAPHY[variant] || TYPOGRAPHY.body,
                    fontFamily: FONTS[weight] || FONTS.PoppinsRegular,
                    color: color || colors.textPrimary,
                    textAlign: align,
                },
                style
            ]}
            {...props}
        >
            {children}
        </Text>
    )
}

export default React.memo(AppText)
