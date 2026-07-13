import styles from './ContactList.module.css';
import { useSelector } from 'react-redux';
import Contact from '../Contact/Contact';
import { selectContacts } from '../../redux/contactsSlice.js';
import { selectNameFilter } from '../../redux/filtersSlice.js';

const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);
  const normalizedFilter = filter.trim().toLowerCase();
  const getVisibleContacts = contacts.filter(contact => contact.name.toLowerCase().includes(normalizedFilter));

  if (contacts.length < 1) {
    return <p className={styles.card}>You don't have any contact yet.</p>;
  }

  if (getVisibleContacts.length < 1) {
    return <p className={styles.card}>No matches found.</p>;
  }

  return (
    <>
      <h2 className={styles.title}>Contact List</h2>
      <div>
        <ul className={styles.list}>
          {getVisibleContacts.map(contact => (
            <li key={contact.id} className={styles.card}>
              <Contact contact={contact} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default ContactList;
