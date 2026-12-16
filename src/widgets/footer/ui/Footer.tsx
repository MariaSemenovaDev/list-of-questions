import { Container } from '@/shared/ui/container'
import { Icon } from '@/shared/ui/icon'

import figma from '@/shared/assets/icons/figma.svg'
import telegram from '@/shared/assets/icons/telegram.svg'
import youtube from '@/shared/assets/icons/youtube.svg'
import tiktok from '@/shared/assets/icons/tiktok.svg'
import github from '@/shared/assets/icons/github.svg'

import styles from './Footer.module.css'

const socialLinks = [
    { name: 'Figma', icon: figma, link: '#' },
    { name: 'Telegram', icon: telegram, link: '#' },
    { name: 'YouTube', icon: youtube, link: '#' },
    { name: 'TikTok', icon: tiktok, link: '#' },
    { name: 'GitHub', icon: github, link: '#' },
]

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <Container className={styles.content}>
                <a href="#" className={styles.logo}>
                    Yeahub
                </a>

                <div className={styles.info}>
                    <p className={styles.title}>
                        Выбери, каким будет IT завтра, вместе с нами
                    </p>

                    <p className={styles.description}>
                        YeaHub — это полностью открытый проект, призванный
                        объединить и улучшить IT-сферу. Наш исходный код
                        доступен для просмотра на{' '}
                        <a href="#">GitHub</a>.
                        Дизайн проекта также открыт для ознакомления в{' '}
                        <a href="#">Figma</a>.
                    </p>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        <span>© 2024 YeaHub</span>
                        <a href="#">Документы</a>
                    </div>

                    <div className={styles.socials}>
                        <p>Ищите нас и в других соцсетях @yeahub_it</p>

                        <ul className={styles.socialList}>
                            {socialLinks.map((item) => (
                                <li key={item.name}>
                                    <a
                                        href={item.link}
                                        className={styles.socialLink}
                                    >
                                        <Icon
                                            src={item.icon}
                                            size={28}
                                            alt={item.name}
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Container>
        </footer>
    )
}