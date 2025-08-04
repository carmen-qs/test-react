import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from "./App"

/* 
import { ShowHidden } from './ShowHidden'
import { ChangeText } from './ChangeText'
import { SaveText } from './SaveText'
import { TaskList } from './TaskList'
import { ChangeColor } from './ChangeColor'
import { CounterMultiple } from './CounterMultiple'
import { ChooseSelect } from './ChooseSelect'
import { ChangeTitle } from './ChangeTitle'
import { ShowMessage } from './ShowMessage'
import { CleaningTimer } from './CleaningTimer'
import { DetectChanges } from './DetectChanges'
import { ConnectionDetector } from './ConnectionDetector'
import { UserInformation } from './UserInformation'
import { ChangeColor } from './ChangeColor' */
import { ChangeUser } from './ChangeUser'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChangeUser />
  </StrictMode>
)
