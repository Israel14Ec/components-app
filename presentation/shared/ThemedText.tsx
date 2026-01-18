import { View, Text, TextProps } from 'react-native'

interface Props extends TextProps {
    className?: string;
    type?: 'normal' | 'h1' | 'h2' | 'semi-bold' | 'link'
}

const ThemedText = ({
    className,
    type,
    ...rest
} : Props) => {

    let styleType = "" 
    
    switch (type) {
        case "normal":
            styleType=' font-normal'
            break;
        case "h1":
            styleType = 'text-3xl'
            break;
        case "h2":
            styleType = 'text-2xl'
            break;
        case "semi-bold":
            styleType = "font-semibold"
            break;
        case "link":
            styleType = ' font-normal underline'
            break;
        default:
        break;
    }

  return (
      <Text 
        className={[
            ' text-light-text dark:text-dark-text',
            styleType,
            className,
        ].join(' ')}  
      {...rest} 
    /> 
  )
}

export default ThemedText