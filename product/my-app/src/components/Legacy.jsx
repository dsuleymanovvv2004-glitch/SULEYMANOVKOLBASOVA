import React, { useState } from 'react';
import './Legacy.css';

const Legacy = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Введите ваше имя';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Введите ваш email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }

    if (!formData.topic) {
      newErrors.topic = 'Выберите тему вопроса';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Введите ваш вопрос';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Вопрос должен содержать минимум 10 символов';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('Данные формы:', formData);
    
    alert(`Вопрос отправлен!\n\nИмя: ${formData.name}\nEmail: ${formData.email}\nТема: ${formData.topic}\nВопрос: ${formData.message}`);
    
    setFormData({
      name: '',
      email: '',
      topic: '',
      message: ''
    });
    setErrors({});
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  const topicOptions = [
    { value: '', label: 'Выберите тему вопроса' },
    { value: 'barcelona', label: 'О карьере в "Барселоне"' },
    { value: 'brazil', label: 'О сборной Бразилии' },
    { value: 'advice', label: 'Советы юным футболистам' },
    { value: 'other', label: 'Другое' }
  ];

  return (
    <div className="legacy">
      <div className="section-content">
        <div className="legacy__header">
          <h1 className="legacy__main-title">НАСЛЕДИЕ И ВЛИЯНИЕ</h1>
          <h2 className="legacy__subtitle">Вдохновение для поколений</h2>
          <div className="title-line"></div>
        </div>

        <div className="legacy__content">
          <div className="legacy__text">
            <p className="legacy__description">
              Его стиль игры изменил восприятие атакующего полузащитника и вдохновил целое поколение футболистов, включая Лионеля Месси, который считает Роналдиньо своим наставником в «Барселоне». Сегодня он — икона футбола и посол его лучших ценностей по всему миру.
            </p>
          </div>

          <div className="form-container">
            <h3 className="form-title">Задайте вопрос легенде</h3>
            
            <form className="question-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ваше имя"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  required
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Ваш e-mail"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  required
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <select
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className={`form-select ${errors.topic ? 'form-select--error' : ''}`}
                  required
                >
                  {topicOptions.map((option, index) => (
                    <option key={index} value={option.value} style={{ color: '#000000' }}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.topic && <span className="error-message">{errors.topic}</span>}
              </div>

              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ваш вопрос или сообщение для Роналдиньо"
                  className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                  rows="4"
                  required
                />
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              <button type="submit" className="submit-btn">
                {isSubmitted ? 'Отправлено!' : 'Отправить вопрос'}
              </button>

              {isSubmitted && (
                <div className="success-message">
                  Ваш вопрос успешно отправлен! Мы свяжемся с вами в ближайшее время.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legacy;