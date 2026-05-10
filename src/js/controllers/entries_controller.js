import { Controller } from "@hotwired/stimulus"

import { getSessionStorage } from '../services/storage_service'
import fetchEntries from "../services/fetch_entries_service"

class EntriesController extends Controller {
  static targets = ['sidebar', 'main']

  async connect() {
    const token = await getSessionStorage('token')

    if (!token) {
      document.dispatchEvent(new CustomEvent('auth:signOut'))
      return
    }

   const entries = await fetchEntries()

   console.log(entries)
  }
}

export default EntriesController
