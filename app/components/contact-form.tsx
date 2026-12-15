"use client";
import {FormEvent,useState} from "react";
import {info} from "../site-content";
export function ContactForm(){
const [formStatus, setFormStatus] = useState<
  "idle" | "sending" | "success" | "error"
>("idle");


  async function send(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  setFormStatus("sending");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "5460029a-0d6f-4888-8e03-2865154488d2",
        subject: "Нова заявка із сайту Dmyterko FrameHouse",
        from_name: "Dmyterko FrameHouse",
        name: formData.get("name"),
        phone: formData.get("phone"),
        area: formData.get("area") || "Не вказано",
        project: formData.get("project") || "Не вказано",
        message: formData.get("message") || "Не вказано",
        botcheck: "",
      }),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error("Помилка надсилання");
    }

    form.reset();
    setFormStatus("success");
  } catch {
    setFormStatus("error");
  }
}

return (<section className="estimate" id="estimate">
      <div className="estimate-copy">
        <p className="eyebrow">Почнімо з прорахунку</p>
        <h2>Маєте проєкт або лише ідею?</h2>
        <p>Залиште контакти — уточнимо площу, ділянку та потрібний обсяг робіт.</p>
        <div className="contact-list"><a href={`tel:${info.phone1Raw}`}>{info.phone1}</a><a href={`tel:${info.phone2Raw}`}>{info.phone2}</a><a href={`mailto:${info.email}`}>{info.email}</a></div>
        <div className="messenger-block">
          <p><b>Є креслення чи планування?</b> Надішліть їх у месенджер або на пошту — так розрахунок буде точнішим.</p>
          <div className="messenger-buttons">
            <a className="messenger-button" href={info.viber}>Viber</a>
            <a className="messenger-button" href={info.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
            <a className="messenger-button" href={`mailto:${info.email}?subject=${encodeURIComponent("Креслення для розрахунку")}`}>Email</a>
          </div>
        </div>
      </div>
      <form onSubmit={send}>
        <label>Ваше ім’я<input name="name" required placeholder="Як до вас звертатися?"/></label>
        <label>Номер телефону<input name="phone" required placeholder="+38 0__ ___ __ __"/></label>
        <label>Орієнтовна площа<input name="area" placeholder="Наприклад, 100 м²"/></label>
        <label className="wide">Що у вас уже є?<select name="project" defaultValue="">
          <option value="" disabled>Оберіть варіант</option>
          <option>Готовий проєкт / креслення</option>
          <option>Ескіз або планування</option>
          <option>Поки лише ідея</option>
        </select></label>
        <label className="wide">Коротко про майбутній будинок<textarea name="message" rows={4} placeholder="Поверховість, населений пункт, чи є готовий проєкт"/></label>
        <label className="consent wide"><input type="checkbox" name="consent" required/><span>Погоджуюся на обробку персональних даних відповідно до <a href="/polityka-konfidentsiinosti" target="_blank">Політики конфіденційності</a></span></label>
        <button
  className="button button-gold"
  type="submit"
  disabled={formStatus === "sending"}
>
  {formStatus === "sending" ? "Надсилання..." : "Надіслати заявку"}
  <b>→</b>
</button>

{formStatus === "success" && (
  <p className="form-status form-success">
    Дякуємо! Заявку успішно надіслано. Ми зв’яжемося з вами.
  </p>
)}

{formStatus === "error" && (
  <p className="form-status form-error">
    Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.
  </p>
)}
      </form>
    </section>);}
