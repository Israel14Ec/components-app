import { TextInput, TextInputProps } from 'react-native'

interface Props extends TextInputProps {
    className?: string
}

const ThemedTextInput = ({className = '', ...rest} : Props) => {
  return (
    <TextInput 
        className={`${className} py-2 px-4 text-black dark:text-white border border-dark-primary rounded-lg`}
        placeholderTextColor={'grey'}
        {...rest}
    />
  )
}

export default ThemedTextInput