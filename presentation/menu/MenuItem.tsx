import { Href, router } from 'expo-router';
import { Pressable, View } from 'react-native';
import ThemedText from '../shared/ThemedText';
import { Ionicons } from "@expo/vector-icons"
import { useThemeColor } from '@/hooks/use-theme-color';

interface Props {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    name: string;

    isFirst?: boolean;
    isLast?: boolean;
}

const MenuItem = ({
    title,
    icon,
    name,
    isFirst = false,
    isLast = false
} : Props) => {

    const [routeName] = name.split('/')
    const primaryColor = useThemeColor({}, 'primary')

    return (
        <Pressable
            onPress={() => router.push( routeName as Href)}
            className=' bg-white dark:bg-black/30 px-5 py-2'
            style={{
                ...(isFirst && {
                    borderTopLeftRadius: 10,
                    borderTopRightRadius: 10,
                    paddingTop: 10
                }),
                ...(isLast && {
                    borderBottonLeftRadius: 10,
                    borderBottonRightRadius: 10,
                    paddingBottom: 10
                }),
            }}
        >
            <View className=' flex flex-row gap-1'>
                <Ionicons name={icon} size={30} color={primaryColor} className=' mr-5'  />
                <ThemedText type='h2'> { title} </ThemedText>
            </View>
        </Pressable>
    )
}

export default MenuItem