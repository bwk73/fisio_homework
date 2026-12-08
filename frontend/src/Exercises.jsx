import { useEffect, useState } from 'react'

const WGER_URL = 'https://wger.de/api/v2/exerciseinfo/'
const PAGE_SIZE = 12
const LANGUAGE_FILTER = 'pt,en'
const LANG_PT = 7
const LANG_EN = 2

function pickTranslation(translations) {
  if (!translations || translations.length === 0) return null
  return (
    translations.find((t) => t.language === LANG_PT) ||
    translations.find((t) => t.language === LANG_EN) ||
    translations[0]
  )
}

function htmlToText(html) {
  const doc = new DOMParser().parseFromString(html || '', 'text/html')
  return doc.body.textContent || ''
}

function getMainImage(images) {
  if (!images || images.length === 0) return null
  const main = images.find((img) => img.is_main) || images[0]
  return main.image
}

function Exercises() {
  const [exercises, setExercises] = useState([])
  const [total, setTotal] = useState(0)
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadExercises() {
      try {
        const url = `${WGER_URL}?format=json&limit=${PAGE_SIZE}&offset=${offset}&language__code=${LANGUAGE_FILTER}`
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`A API de exercícios respondeu com erro ${response.status}.`)
        }
        const data = await response.json()
        if (!ignore) {
          setExercises(data.results)
          setTotal(data.count)
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || 'Não foi possível carregar os exercícios.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadExercises()

    return () => {
      ignore = true
    }
  }, [offset, reloadKey])

  function goToOffset(newOffset) {
    setLoading(true)
    setError('')
    setOpenId(null)
    setOffset(newOffset)
  }

  function retry() {
    setLoading(true)
    setError('')
    setReloadKey((k) => k + 1)
  }

  const currentPage = Math.floor(offset / PAGE_SIZE) + 1
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  return (
    <div className="container py-4">
      <h2 className="mb-3">Exercícios</h2>

      {error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button className="btn btn-sm btn-outline-danger" onClick={retry}>
            Tentar de novo
          </button>
        </div>
      )}

      {loading && (
        <div className="d-flex align-items-center gap-2 mb-3">
          <div className="spinner-border spinner-border-sm" role="status"></div>
          <span>Carregando exercícios...</span>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="row g-3">
            {exercises.map((exercise) => {
              const translation = pickTranslation(exercise.translations)
              const name = translation ? translation.name : 'Sem nome'
              const imageUrl = getMainImage(exercise.images)
              const muscles = exercise.muscles
                .map((m) => m.name_en || m.name)
                .join(', ')
              const equipment = exercise.equipment.map((e) => e.name).join(', ')
              const isOpen = openId === exercise.id

              return (
                <div className="col-12 col-md-6 col-lg-4" key={exercise.id}>
                  <div className="card h-100">
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt={name}
                        className="card-img-top"
                        style={{ height: '180px', objectFit: 'contain' }}
                      />
                    )}
                    <div className="card-body">
                      <h5 className="card-title">{name}</h5>
                      <p className="card-text mb-1">
                        <strong>Categoria:</strong>{' '}
                        {exercise.category ? exercise.category.name : '-'}
                      </p>
                      <p className="card-text mb-1">
                        <strong>Músculos:</strong> {muscles || '-'}
                      </p>
                      <p className="card-text">
                        <strong>Equipamento:</strong> {equipment || '-'}
                      </p>
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => setOpenId(isOpen ? null : exercise.id)}
                      >
                        {isOpen ? 'Ocultar descrição' : 'Ver descrição'}
                      </button>
                      {isOpen && (
                        <p className="mt-2 mb-0">
                          {htmlToText(translation ? translation.description : '') ||
                            'Sem descrição.'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <button
              className="btn btn-outline-secondary"
              disabled={offset === 0}
              onClick={() => goToOffset(Math.max(0, offset - PAGE_SIZE))}
            >
              Anterior
            </button>
            <span>
              Página {currentPage} de {totalPages}
            </span>
            <button
              className="btn btn-outline-secondary"
              disabled={offset + PAGE_SIZE >= total}
              onClick={() => goToOffset(offset + PAGE_SIZE)}
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Exercises