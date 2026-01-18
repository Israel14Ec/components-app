import { useRef } from 'react'
import { Animated, Easing } from 'react-native';

export const useAnimation = () => {

    const animatedOpacity = useRef(new Animated.Value(0)).current;
    const animatedTop = useRef(new Animated.Value(-100)).current;

    const fadeIn = ({ 
        duration = 300, 
        toValue = 1, 
        useNativeDriver = true,
         easing = Easing.linear,
         callback = () => {},
    }) => {
        Animated.timing(animatedOpacity, {
            toValue,
            duration: duration,
            useNativeDriver,
            easing
        }).start(callback);
    }

    const fadeOut = ({ 
        duration = 300, 
        toValue = 0, 
        useNativeDriver = true,
        easing = Easing.out(Easing.exp),
        callback = () => {},
    }) => {
        Animated.timing(animatedOpacity, {
            toValue,
            duration,
            useNativeDriver,
            easing,
        }).start(() => animatedTop.resetAnimation(callback));
    }

    const startMovingTopPosition = ({
        initialPosition = -100,
         duration = 300, 
        toValue = 0, 
        useNativeDriver = true,
        easing = Easing.bounce,
        callback = () => {},
    }) => {
        animatedTop.setValue(initialPosition)
        
        Animated.timing(animatedTop, {
            toValue,
            duration,
            useNativeDriver,
            easing: easing
        }).start(callback)

    }

    return {
        animatedTop,
        animatedOpacity,

        fadeIn,
        fadeOut,
        startMovingTopPosition
    }
}
