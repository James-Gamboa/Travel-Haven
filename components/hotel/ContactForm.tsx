import { Button } from "@/components/ui/Button";

export const ContactForm = () => {
  return (
    <>
      <div className="form-content__text">
        <h2>Contact</h2>
        <p>
          Thank you for visiting our contact page. We are available to answer
          any questions or concerns you may have. Please feel free to contact
          us. We will reply as soon as possible.
        </p>
      </div>
      <form
        action="https://formsubmit.co/leivahotels.cr@gmail.com"
        method="POST"
        className="form"
      >
        <label htmlFor="contact-name" className="w-full text-center">
          <input
            className="form__input"
            type="text"
            name="name"
            id="contact-name"
            placeholder="Name"
            required
          />
        </label>
        <label htmlFor="contact-email" className="w-full text-center">
          <input
            className="form__input"
            type="email"
            name="email"
            id="contact-email"
            placeholder="Email"
            required
          />
        </label>
        <label htmlFor="contact-tel" className="w-full text-center">
          <input
            className="form__input"
            type="tel"
            name="tel"
            id="contact-tel"
            placeholder="Phone"
            required
          />
        </label>
        <label htmlFor="contact-comment" className="w-full text-center">
          <input
            className="form__input form__input--comment"
            type="text"
            name="comment"
            id="contact-comment"
            placeholder="Comment"
          />
        </label>
        <div className="flex justify-center gap-4">
          <Button type="submit" name="send" className="form__buttons">
            Send
          </Button>
          <Button type="reset" name="reset" className="form__buttons">
            Reset
          </Button>
        </div>
      </form>
    </>
  );
};
