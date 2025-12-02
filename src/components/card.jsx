import styles from './card.module.css'

export const Card = ({name, imageUrl, films}) => {
    return(
        <div className={styles.cardBackground}>
            <img className={styles.cardImageUrl} src={imageUrl} alt={name}/>
            <h2 className={styles.cardName}>{name}</h2>
            {films.length > 0 ? <p className={styles.cardFilms}>{films}</p> : <p className={styles.noFilms}>Sem filmes</p>}
        </div>
    )
}