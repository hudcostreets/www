import css from './SignupBox.module.scss'

/** HCCS's newsletter is on Buttondown; this posts to its embed endpoint, which confirms in a new tab. */
const BUTTONDOWN_SUBSCRIBE = 'https://buttondown.com/api/emails/embed-subscribe/hccs'

export default function SignupBox({ title = 'Join us', blurb = 'One email a month on what we’re working on.' }: { title?: string, blurb?: string }) {
  return (
    <form className={css.box} action={BUTTONDOWN_SUBSCRIBE} method="post" target="_blank">
      <div className="display display-sm">{title}</div>
      <div className={css.blurb}>{blurb}</div>
      <div className={css.row}>
        <label className="visually-hidden" htmlFor="signup-email">Email address</label>
        <input id="signup-email" className={css.input} type="email" name="email" placeholder="Email address" required />
        <button className={css.button} type="submit">Sign up</button>
      </div>
    </form>
  )
}
