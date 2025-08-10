// src/components/App/App.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ContactForm from "../ContactForm/ContactForm";
import SearchBox from "../SearchBox/SearchBox";
import ContactList from "../ContactList/ContactList";
import styles from "./App.module.css";

import { fetchContacts } from "../../redux/contactsOps";
import {
  selectContactsLoading,
  selectContactsError,
} from "../../redux/contactsSlice";

export default function App() {
  const dispatch = useDispatch();
  const loading = useSelector(selectContactsLoading);
  const error = useSelector(selectContactsError);

  useEffect(() => {
    // Sayfa yüklendiğinde backend'den kişileri çek
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Phonebook</h1>

        <ContactForm />
        <SearchBox />

        {loading && <p>Loading...</p>}
        {error && <p className={styles.error}>Error: {error}</p>}

        <ContactList />
      </div>
    </div>
  );
}