import styles from './FeatureCard.module.css';
import { Link } from 'react-router';
interface FeatureCardProps {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    href: string;
}

export default function FeatureCard(props: FeatureCardProps) {
    return(        
        <Link to={props.href} className={styles.card}>
            <div className={styles.imageFrame}>

            <img src={props.image} alt ={props.imageAlt}/>

            </div>

            <h2> {props.title} </h2>
            <div className={styles.cardFooter}>
                <p>{props.description}</p>
                <span className={styles.arrow} aria-hidden="true">
                    →
                </span>
            </div>
        </Link>
    );
}