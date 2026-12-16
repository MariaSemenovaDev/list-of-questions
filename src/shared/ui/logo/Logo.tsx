import { Icon } from '@/shared/ui/icon'
import logo from '@/shared/assets/images/logo.svg'
import styles from './Logo.module.css'

export const Logo = () => {
    return (
        <div className={styles.logo}>
            <Icon src={logo} size={33} alt="" />
            <span>Yeahub</span>
        </div>
    )
}