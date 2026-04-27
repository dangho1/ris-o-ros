<script lang="ts">
  let { form } = $props();

  const categories = ["Träning", "Ledning", "Schema", "Övrigt"];
</script>

<svelte:head>
  <title>Ris & Ros-låda | Fyrisfjädern</title>
  <meta
    name="description"
    content="Skicka in ris och ros till Fyrisfjäderns sportskommitté. Feedback om träning, ledning eller annat."
  />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin="anonymous"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Kanit:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<main>
  <header class="site-header" aria-label="Fyrisfjädern Badmintonklubb">
    <a class="brand" href="https://www.fyrisfjadern.se/">
      <img
        src="https://www.fyrisfjadern.se/wp-content/uploads/2022/11/cropped-page-logo-1.png"
        alt="Fyrisfjädern Badmintonklubb"
      />
      <span>
        <strong>Fyrisfjädern</strong>
        <small>Sveriges mest framgångsrika badmintonklubb</small>
      </span>
    </a>
    <p>Ris & Ros</p>
  </header>

  <section class="frame">
    <div class="intro">
      <p class="eyebrow">Fyrisfjädern</p>
      <h1>Ris & Ros-låda</h1>
      <p class="lead">
        Hjälp Sportkommittén att göra klubben bättre. Skriv vad som funkar bra,
        vad som kan förbättras, eller ge förslag till nya idéer.
      </p>
      <ul>
        <li>Du kan vara anonym eller ange namn.</li>
        <li>Feedbacken går direkt till Sportkommittén.</li>
        <li>Håll tonen respektfull och konkret.</li>
      </ul>
    </div>

    <form method="POST" class="card" novalidate>
      <h2>Skicka feedback</h2>

      {#if form?.success}
        <p class="message success">{form.message}</p>
      {:else if form?.message}
        <p class="message error">{form.message}</p>
      {/if}

      <label for="category">Kategori</label>
      <select id="category" name="category" required>
        {#each categories as category}
          <option
            value={category}
            selected={(form?.values?.category ?? categories[0]) === category}
            >{category}</option
          >
        {/each}
      </select>

      <label for="feedback">Din feedback *</label>
      <textarea
        id="feedback"
        name="feedback"
        rows="7"
        required
        minlength="8"
        maxlength="3000">{form?.values?.feedback ?? ""}</textarea
      >

      <label for="name">Namn (valfritt)</label>
      <input
        id="name"
        name="name"
        type="text"
        maxlength="120"
        autocomplete="name"
        placeholder="Skriv ditt namn om du vill"
        value={form?.values?.name ?? ""}
      />

      <input
        type="text"
        name="club_website"
        tabindex="-1"
        autocomplete="off"
        class="honeypot"
      />

      <button type="submit">Skicka till Sportkommittén</button>
    </form>
  </section>
</main>

<style>
  main {
    display: grid;
    gap: 1.1rem;
    place-items: center;
    padding: 1rem 1rem 3rem;
  }

  .site-header {
    width: min(1080px, 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.8rem 0;
    border-bottom: 1px solid var(--line);
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    color: inherit;
    text-decoration: none;
  }

  .brand img {
    width: 56px;
    height: auto;
  }

  .brand span {
    display: grid;
    gap: 0.1rem;
  }

  .brand strong,
  .site-header > p {
    font-family: 'Kanit', 'Inter', sans-serif;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.1;
    text-transform: uppercase;
  }

  .brand small {
    color: var(--ink-soft);
    font-size: 0.78rem;
  }

  .site-header > p {
    color: var(--accent);
    letter-spacing: 0.08em;
  }

  .frame {
    width: min(1080px, 100%);
    display: grid;
    gap: 1.25rem;
    grid-template-columns: 1fr;
    align-items: start;
  }

  .intro,
  .card {
    border: 1px solid var(--line);
    border-radius: 4px;
    background: var(--card);
    box-shadow: var(--shadow);
  }

  .intro {
    position: relative;
    overflow: hidden;
    padding: clamp(1.35rem, 2vw + 1rem, 2.2rem);
    border-color: transparent;
    background:
      linear-gradient(135deg, rgba(0, 103, 177, 0.92), rgba(54, 96, 166, 0.9)),
      url('https://www.fyrisfjadern.se/wp-content/uploads/2025/12/587276961_18542564515051797_8164897240643130448_n-e1765970807143.jpg') center / cover;
    color: white;
  }

  .intro::after {
    content: '';
    position: absolute;
    right: -4rem;
    bottom: -4rem;
    width: 13rem;
    height: 13rem;
    border: 26px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--gold);
    margin-bottom: 0.8rem;
  }

  h1 {
    max-width: 8ch;
    font-size: clamp(2.4rem, 7vw, 4.5rem);
    text-transform: uppercase;
    margin-bottom: 0.9rem;
  }

  .lead {
    max-width: 52ch;
    font-size: 1.05rem;
    color: rgba(255, 255, 255, 0.9);
  }

  ul {
    margin: 1.1rem 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.45rem;
  }

  li::before {
    content: "•";
    color: var(--gold);
    font-weight: 700;
    margin-right: 0.45rem;
  }

  .card {
    padding: clamp(1.1rem, 2vw + 0.9rem, 1.9rem);
    display: grid;
    gap: 0.55rem;
  }

  h2 {
    color: var(--accent);
    font-size: 1.55rem;
    text-transform: uppercase;
    margin-bottom: 0.3rem;
  }

  label {
    color: var(--ink);
    font-size: 0.92rem;
    font-weight: 700;
    margin-top: 0.45rem;
  }

  select,
  textarea,
  input {
    width: 100%;
    padding: 0.75rem 0.85rem;
    border: 1px solid var(--line);
    border-radius: 2px;
    background: #ffffff;
    transition:
      border-color 150ms ease,
      box-shadow 150ms ease;
  }

  select:focus,
  textarea:focus,
  input:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  textarea {
    resize: vertical;
    min-height: 9.2rem;
  }

  button {
    margin-top: 0.8rem;
    border: 0;
    border-radius: 2px;
    padding: 0.9rem 1.1rem;
    font-family: 'Kanit', 'Inter', sans-serif;
    font-weight: 600;
    text-transform: uppercase;
    background: var(--accent);
    color: white;
    cursor: pointer;
    transition:
      transform 120ms ease,
      background 120ms ease;
  }

  button:hover {
    transform: translateY(-1px);
    background: var(--accent-dark);
  }

  button:active {
    transform: translateY(0);
  }

  .message {
    margin: 0.2rem 0 0.55rem;
    border-radius: 2px;
    padding: 0.65rem 0.8rem;
    font-weight: 600;
  }

  .success {
    background: rgba(31, 122, 82, 0.14);
    color: var(--success);
  }

  .error {
    background: rgba(196, 50, 50, 0.12);
    color: #8d1919;
  }

  .honeypot {
    position: absolute;
    left: -9999px;
    top: -9999px;
    height: 1px;
    width: 1px;
    opacity: 0;
    pointer-events: none;
  }

  @media (min-width: 900px) {
    main {
      padding: 1.4rem 1.5rem 3.5rem;
    }

    .frame {
      grid-template-columns: 1.05fr 0.95fr;
      gap: 1.5rem;
    }
  }

  @media (max-width: 560px) {
    .site-header {
      align-items: flex-start;
      flex-direction: column;
    }

    .site-header > p {
      display: none;
    }
  }
</style>
