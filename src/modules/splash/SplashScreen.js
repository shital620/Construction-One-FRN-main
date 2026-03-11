import React, { useEffect, useRef } from 'react';
import { View, Animated, Image, Text, StyleSheet, Easing } from 'react-native';
import { useSelector } from 'react-redux';
import MainView from '../../shared/components/layout/MainView';

const SplashScreen = ({ navigation }) => {

    const { isAuthenticated } = useSelector(state => state.auth);


    const groundOpacity = useRef(new Animated.Value(0)).current;
    const groundScale = useRef(new Animated.Value(1)).current;


    const toolOpacity = useRef(new Animated.Value(1)).current;

    const toolScale = useRef(new Animated.Value(0)).current;
    const toolMoveY = useRef(new Animated.Value(0)).current;
    const toolMoveX = useRef(new Animated.Value(0)).current;

    const finalLogoOpacity = useRef(new Animated.Value(0)).current;

    // ⭐ paper opening values (scaleX only)
    const reveal1 = useRef(new Animated.Value(0)).current;
    const reveal2 = useRef(new Animated.Value(0)).current;
    const reveal3 = useRef(new Animated.Value(0)).current;


    const letters = "construction".split("");

    const letterAnimations = useRef(
        letters.map(() => ({
            y: new Animated.Value(25),
            opacity: new Animated.Value(0)
        }))
    ).current;

    const animateLetters = () => {
        Animated.stagger(
            80,
            letterAnimations.map(anim =>
                Animated.sequence([
                    Animated.parallel([
                        Animated.timing(anim.opacity, {
                            toValue: 1,
                            duration: 200,
                            useNativeDriver: true
                        }),
                        Animated.timing(anim.y, {
                            toValue: -12,
                            duration: 220,
                            easing: Easing.out(Easing.ease),
                            useNativeDriver: true
                        })
                    ]),
                    Animated.spring(anim.y, {
                        toValue: 0,
                        friction: 4,
                        useNativeDriver: true
                    })
                ])
            )
        ).start();
    };


    useEffect(() => {

        Animated.sequence([
            Animated.delay(300),

            Animated.parallel([
                Animated.timing(groundOpacity, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true
                }),

                Animated.timing(groundScale, {
                    toValue: 0.0,
                    duration: 900,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true
                })
            ]),

            // ⏸️ Small pause before tool
            Animated.delay(100),

            // 🔧 Tool gentle zoom in
            Animated.spring(toolScale, {
                toValue: 1,
                friction: 6,
                tension: 1,
                useNativeDriver: true
            }),

            // 🔧 Tool lift + shrink
            Animated.parallel([
                Animated.timing(toolScale, {
                    toValue: 0.55,
                    duration: 900,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true
                }),
                Animated.timing(toolMoveY, {
                    toValue: -260,
                    duration: 900,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true
                })
            ]),

            //  Tool merge to logo
            Animated.parallel([
                Animated.timing(toolMoveX, {
                    toValue: 350,
                    duration: 900,
                    easing: Easing.out(Easing.exp),
                    useNativeDriver: true
                }),
                Animated.timing(toolMoveY, {
                    toValue: 250,
                    duration: 900,
                    easing: Easing.out(Easing.exp),
                    useNativeDriver: true
                }),
                Animated.spring(toolScale, {
                    toValue: 0.25,
                    friction: 7,
                    tension: 1,
                    useNativeDriver: true
                })
            ]),

            //  Fade out ground & tool → show logo
            Animated.parallel([
                Animated.timing(toolOpacity, {
                    toValue: 0,
                    duration: 500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true
                }),
                Animated.timing(groundOpacity, {
                    toValue: 0,
                    duration: 500,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true
                }),
                Animated.timing(finalLogoOpacity, {
                    toValue: 1,
                    duration: 700,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: true
                })
            ]),

            //  Bricks paper-open reveal
            Animated.stagger(160, [
                Animated.spring(reveal1, { toValue: 1, friction: 7, useNativeDriver: true }),
                Animated.spring(reveal2, { toValue: 1, friction: 7, useNativeDriver: true }),
                Animated.spring(reveal3, { toValue: 1, friction: 7, useNativeDriver: true }),
            ])

        ]).start(() => {
            animateLetters();
            setTimeout(() => {
                navigation.replace(isAuthenticated ? 'Main' : 'Auth');
            }, 1200);
        });

    }, []);

    return (
        <MainView>
            <View style={styles.container}>

                {/* Ground */}
                {/* <Animated.View style={[styles.ground, { opacity: groundOpacity }]} /> */}
                <Animated.View
                    style={[
                        styles.ground,
                        {
                            opacity: groundOpacity,
                            transform: [{ scale: groundScale }]
                        }
                    ]}
                />

                {/* Big Tool */}
                <Animated.Image
                    source={require('../../assets/splash/tool.png')}
                    style={[
                        styles.tool,
                        {
                            opacity: toolOpacity,
                            transform: [
                                { scale: toolScale },
                                { translateY: toolMoveY },
                                { translateX: toolMoveX }
                            ]
                        }
                    ]}
                />

                {/* Final Logo */}
                <Animated.View style={[styles.logoWrapper, { opacity: finalLogoOpacity }]}>

                    {/* construction + tool */}
                    <View style={styles.topRow}>
                        <View style={{ flexDirection: 'row' }}>
                            {letters.map((char, index) => (
                                <Animated.Text
                                    key={index}
                                    style={[
                                        styles.constructionText,
                                        {
                                            opacity: letterAnimations[index].opacity,
                                            transform: [{ translateY: letterAnimations[index].y }]
                                        }
                                    ]}
                                >
                                    {char}
                                </Animated.Text>
                            ))}
                        </View>

                        <Image
                            source={require('../../assets/splash/tool.png')}
                            style={styles.smallTool}
                        />
                    </View>

                    {/* paper opening bricks + one */}
                    <View style={styles.bottomRow}>

                        <View style={styles.bricksRow}>
                            <Animated.View style={[styles.brick, { backgroundColor: '#C92A2A', transform: [{ scaleX: reveal1 }] }]} />
                            <Animated.View style={[styles.brick, { backgroundColor: '#F76707', transform: [{ scaleX: reveal2 }] }]} />
                            <Animated.View style={[styles.brick, { backgroundColor: '#F59F00', transform: [{ scaleX: reveal3 }] }]} />
                        </View>

                        <Text style={styles.oneText}>one</Text>
                    </View>

                </Animated.View>

            </View>
        </MainView>
    );
};

export default SplashScreen;
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#E8DED2',
        justifyContent: 'center',
        alignItems: 'center'
    },

    ground: {
        position: 'absolute',

        width: '90%',
        height: 100,

        borderRadius: '75%',

        backgroundColor: '#B8956C',

        bottom: '36%',

        opacity: 1
    }
    // ground: {
    //     position: 'absolute',

    //     width: '92%',
    //     height: 130,

    //     borderRadius: 500,

    //     backgroundColor: '#B8956C',

    //     bottom: '36%',
    // }

    ,

    tool: {
        width: 90,
        height: 90
    },

    logoWrapper: {
        alignItems: 'flex-start'
    },

    topRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: -4
    },

    // constructionText: {
    //     fontSize: 30,
    //     fontWeight: '600',
    //     color: '#4A4A4A'
    // },
    constructionText: {
        fontSize: 30,
        fontWeight: '600',
        color: '#4A4A4A',

        lineHeight: 32,     // ⭐ controls bottom gap
        includeFontPadding: false
    },

    oneText: {
        fontSize: 26,
        marginLeft: 6,
        color: '#4A4A4A'
    },

    smallTool: {
        width: 26,
        height: 26,
        marginLeft: 5
    },

    bricksRow: {
        flexDirection: 'row',
        marginTop: 1
    },

    brick: {
        width: 42,
        height: 18,
        borderRadius: 5,
        marginRight: 4,
        transformOrigin: 'right'
    }
});
