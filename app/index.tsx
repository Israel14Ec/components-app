import { animationMenuRoutes, menuRoutes, uiMenuRoutes } from '@/constants/Routes'
import MenuItem from '@/presentation/menu/MenuItem'
import { View } from 'react-native'

const ComponentsApp = () => {
  return (

        <View className=' my-5'>

            <View className=' py-5'>
                {
                    animationMenuRoutes.map((route, index) => (
                        <MenuItem
                            key={index}
                            title={route.title}
                            icon={route.icon}
                            name={route.name}
                            isFirst={ index === 0}
                            isLast={ index === animationMenuRoutes.length -1}
                        />
                    ))
                }
            </View>
            
            <View className=' py-5'>
  {
            uiMenuRoutes.map((route, index) => (
                <MenuItem
                    key={index}
                    title={route.title}
                    icon={route.icon}
                    name={route.name}
                    isFirst={ index === 0}
                    isLast={ index === uiMenuRoutes.length -1}
                />
            ))
        }
            </View>

        <View className=' py-5'>
            {
                menuRoutes.map((route, index) => (
                    <MenuItem
                        key={index}
                        title={route.title}
                        icon={route.icon}
                        name={route.name}
                        isFirst={ index === 0}
                        isLast={ index === menuRoutes.length -1}
                    />
                ))
            }
        </View>
        </View>
  )
}

export default ComponentsApp