import React, { useState } from 'react';
import './FanClub.css';

const FanClub = () => {
  const [formData, setFormData] = useState({
    email: '',
    agree: false
  });

  const [errors, setErrors] = useState({});
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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

    if (!formData.email.trim()) {
      newErrors.email = 'Введите ваш email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }

    if (!formData.agree) {
      newErrors.agree = 'Необходимо согласие для подписки';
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

    console.log('Данные подписки:', formData);
    
    setIsSubscribed(true);
    
    setFormData({
      email: '',
      agree: false
    });
    setErrors({});
    
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  return (
    <div className="fan-club">
      <div className="section-content">
        <div className="fan-club__header">
          <h1 className="fan-club__main-title">СТАНЬ ЧАСТЬЮ ИСТОРИИ</h1>
          <div className="title-line"></div>
        </div>

        <div className="fan-club__content">
          <div className="form-container">
            {isSubscribed ? (
              <div className="subscription-success">
                <div className="success-icon">✓</div>
                <h3 className="success-title">Вы успешно подписались на рассылку!</h3>
                <p className="success-message">
                  Спасибо за присоединение к сообществу поклонников Роналдиньо. Первый информационный бюллетень придет вам в ближайшее время.
                </p>
                <button 
                  className="success-btn"
                  onClick={() => setIsSubscribed(false)}
                >
                  Вернуться к форме
                </button>
              </div>
            ) : (
              <div className="subscription-form">
                <h3 className="form__title">Подпишись на рассылку</h3>
                <p className="form__subtitle">
                  Будьте первыми, кто узнает новости о Роналдиньо и получайте эксклюзивные материалы
                </p>

                <form className="subscribe-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <div className="input-with-btn">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Введите ваш e-mail"
                        className={`email-input ${errors.email ? 'email-input--error' : ''}`}
                        required
                      />
                      <button type="submit" className="subscribe-btn">
                        Подписаться
                      </button>
                    </div>
                    {errors.email && <span className="error-message">{errors.email}</span>}
                  </div>

                  <div className="checkbox-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        className={`checkbox-input ${errors.agree ? 'checkbox-input--error' : ''}`}
                        required
                      />
                      <span className="checkbox-custom"></span>
                      <span className="checkbox-text">
                        Я согласен получать новости и принимаю политику конфиденциальности
                      </span>
                    </label>
                    {errors.agree && <span className="error-message">{errors.agree}</span>}
                  </div>

                  <div className="form-note">
                    * Подписываясь, вы соглашаетесь с обработкой персональных данных.
                    Вы можете отписаться в любой момент.
                  </div>
                </form>
              </div>
            )}
          </div>

          <div className="fan-club__text">
            <p className="fan-club__description">
              Дух Роналдиньо — это не просто воспоминания, а живая эмоция. Подпишитесь, чтобы оставаться на связи с легендой: получать редкие архивные материалы, новости и быть в курсе того, как «Волшебник» продолжает дарить радость миру футбола и за его пределами.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanClub;