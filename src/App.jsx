import { useState, useEffect } from 'react'
import styles from './App.module.css'
import { api } from './api/api'
import { Card } from './components/card'

function App() {
  const [data, setData] = useState([])
  const [searchName, setSearchName] = useState("")
  const [searchPage, setSearchPage] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/character/?name=${searchName}&page=${searchPage}`).then((response) => {
      setLoading(true)
      setData(response.data.data)
        setLoading(false)

    }).catch((error) => {
      console.error("ERRO AO ACESSAR API", error)
        setLoading(false)
    })
  }, [searchPage, searchName])

  return (
    <>
      <h1 className={styles.title}>Disney Characters</h1>
      <main>
        <div style={{display: "flex", flexWrap: "wrap", gap: "5px", alignItems: "center", justifyContent: "center"}}>
        <input type="text" value={searchPage} onChange={(e) => setSearchPage(e.target.value)} placeholder='1/197'/>
        <input type="text" value={searchName} onChange={(e) => setSearchName(e.target.value)} placeholder="Procure um personagem"/>
      </div>

      <div className={styles.wrapCards}>
        {loading && <h1>CARREGANDO...</h1>}
        {data.map((item, index) => {
          return(
            <div key={index}>
              <Card imageUrl={item.imageUrl} name={item.name} films={item.films}/>
            </div>

          ) 
        })}
      </div>
    </main>
    </>
  )
}
export default App
