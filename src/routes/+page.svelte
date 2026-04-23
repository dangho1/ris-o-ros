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
    href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Source+Sans+3:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<main>
  <section class="frame">
    <div class="intro">
      <p class="eyebrow">Badmintonklubben</p>
      <h1>Ris & Ros-låda</h1>
      <p class="lead">
        Hjälp Sportkommittén att göra klubben bättre. Skriv vad som funkar bra,
        vad som kan förbattras, eller ge förslag till nya idéer.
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
    place-items: center;
    padding: 2.2rem 1rem 3rem;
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
    border-radius: 28px;
    background: var(--card);
    box-shadow: var(--shadow);
    backdrop-filter: blur(8px);
  }

  .intro {
    padding: clamp(1.35rem, 2vw + 1rem, 2.2rem);
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.14em;
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--ink-soft);
    margin-bottom: 0.8rem;
  }

  h1 {
    font-size: clamp(2rem, 6vw, 3.25rem);
    margin-bottom: 0.9rem;
  }

  .lead {
    max-width: 52ch;
    font-size: 1.05rem;
    color: var(--ink-soft);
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
    color: var(--accent);
    font-weight: 700;
    margin-right: 0.45rem;
  }

  .card {
    padding: clamp(1.1rem, 2vw + 0.9rem, 1.9rem);
    display: grid;
    gap: 0.55rem;
  }

  h2 {
    font-size: 1.45rem;
    margin-bottom: 0.3rem;
  }

  label {
    font-weight: 700;
    margin-top: 0.45rem;
  }

  select,
  textarea,
  input {
    width: 100%;
    padding: 0.75rem 0.85rem;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #fffefc;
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
    border-radius: 999px;
    padding: 0.85rem 1.1rem;
    font-weight: 700;
    background: linear-gradient(135deg, #c83e1e, #e7673f);
    color: white;
    cursor: pointer;
    transition:
      transform 120ms ease,
      filter 120ms ease;
  }

  button:hover {
    transform: translateY(-1px);
    filter: saturate(1.05);
  }

  button:active {
    transform: translateY(0);
  }

  .message {
    margin: 0.2rem 0 0.55rem;
    border-radius: 11px;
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
      padding: 3.5rem 1.5rem;
    }

    .frame {
      grid-template-columns: 1.05fr 0.95fr;
      gap: 1.5rem;
    }
  }
</style>
