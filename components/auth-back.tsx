'use client';

// Back arrow for signed-out auth screens (signin/signup/reset, which is
// also where tapping Profile signed-out lands). Goes back in history
// when there is somewhere to go back to, otherwise home — a signed-out
// user must never be trapped on the sign-in screen.
export default function AuthBack() {
  function goBack() {
    if (window.history.length > 1) window.history.back();
    else window.location.href = '/';
  }
  return (
    <button type="button" className="auth-back" onClick={goBack} aria-label="Back">
      <span aria-hidden="true">←</span> Back
    </button>
  );
}
