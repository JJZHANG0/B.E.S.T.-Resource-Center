import {createRoot} from 'react-dom/client'
import './styles/base.css'
import './styles/bookends.css'
import {WorkbenchApp} from './workbench/WorkbenchApp'
createRoot(document.getElementById('root')!).render(<WorkbenchApp/>)
