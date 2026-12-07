import { useState } from 'react';
import { profile } from '../data/portfolio.js';
import { useI18n } from '../i18n/language.js';

// Sem servidor: o formulário monta o e-mail e abre o aplicativo de e-mail de quem está visitando.
function buildMailto({ name, message, subject }) {
  const body = `${message}\n\n— ${name}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactWindow() {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [mailto, setMailto] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const link = buildMailto({
      name: name.trim(),
      message: message.trim(),
      subject: t('contact.subject', { name: name.trim() }),
    });
    setMailto(link);
    window.location.href = link;
  }

  return (
    <div className="contact-window">
      <form className="contact-form" onSubmit={handleSubmit}>
        <label className="contact-field">
          <span>{t('contact.name')}</span>
          <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="contact-field">
          <span>{t('contact.message')}</span>
          <textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} required />
        </label>
        <button className="btn btn-default" type="submit">
          {t('contact.submit')}
        </button>
        {mailto && (
          <p className="contact-hint" role="status">
            {t('contact.hint')} <a href={mailto}>{t('contact.hintLink')}</a>{' '}
            {t('contact.hintEnd', { email: profile.email })}
          </p>
        )}
      </form>

      <address className="contact-links">
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </address>
    </div>
  );
}
