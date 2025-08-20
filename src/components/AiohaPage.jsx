import { useState } from 'react'
import { useAioha, AiohaModal } from '@aioha/react-ui'
import { KeyTypes } from '@aioha/aioha'
import '@aioha/react-ui/dist/build.css'

const AiohaPage = () => {
  const [modalDisplayed, setModalDisplayed] = useState(false)
  const { user } = useAioha()

  return (
    <>
      <button 
        onClick={() => setModalDisplayed(true)} 
        style={{ padding: "8px 16px", borderRadius: "8px", cursor: "pointer", marginBottom: "10px" }}
      >
        {user ?? 'Connect Wallet'}
      </button>

      <AiohaModal
        displayed={modalDisplayed}
        loginOptions={{
          msg: 'Login',
          keyType: KeyTypes.Posting,
        }}
        onLogin={(data) => console.log('✅ Login success:', data)}
        onClose={() => setModalDisplayed(false)}
      />
    </>
  )
}

export default AiohaPage
 