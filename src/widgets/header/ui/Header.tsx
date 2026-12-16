import { Container } from '@/shared/ui/container'
import { Button } from '@/shared/ui/button'
import { Logo } from '@/shared/ui/logo'
import styles from './Header.module.css'


const navMenu = [
    {name: 'База вопросов', link: '#',},
    {name: 'Тренажер', link: '#',},
    {name: 'Материалы', link: '#',},
    {name: 'Навыки (hh)', link: '#',},
]


export const Header = () => {

    return (
        <header className={styles.header}>
            <Container className={styles.content}>
                <a href="/">
                    <Logo />
                </a>
                <nav>
                    <ul className={styles.menu}>
                        {navMenu.map((item) => {
                            return (
                                <li key={item.name}>
                                    <a href={item.link}>{item.name}</a>
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <Button variant="text">Вход</Button>
                    <Button>Регистрация</Button>
                </div>
            </Container>
        </header>
    );
};