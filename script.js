const byId = (id) => document.getElementById(id);

function renderWorksGrid() {
  const grid = byId("worksGrid");
  if (!grid) return;

  grid.innerHTML = works
    .map(
      (work) => `
        <article class="work-card">
          <a href="work.html?id=${work.id}" aria-label="${work.title}の詳細を見る">
            <figure>
              <img src="${work.image}" alt="${work.name}" loading="lazy" />
            </figure>
            <div class="work-card-body">
              <p><span class="category-mark" aria-hidden="true"></span>${work.category}</p>
              <h3>${work.title}</h3>
              <span>View detail</span>
            </div>
          </a>
        </article>
      `
    )
    .join("");
}

function renderWorkDetail() {
  const detail = byId("workDetail");
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const work = works.find((item) => item.id === params.get("id")) || works[0];
  document.title = `${work.title} | GURUKUMA`;

  detail.innerHTML = `
    <section class="detail-hero">
      <a class="back-link" href="index.html#works">Back to works</a>
      <p class="eyebrow">${work.category}</p>
      <h1>${work.title}</h1>
      <p>${work.summary}</p>
    </section>

    <section class="detail-layout">
      <figure class="detail-image">
        <img src="${work.image}" alt="${work.name}" />
      </figure>
      <div class="detail-copy">
        <dl>
          <div>
            <dt>作品名</dt>
            <dd>${work.name}</dd>
          </div>
          <div>
            <dt>概要</dt>
            <dd>${work.summary}</dd>
          </div>
          <div>
            <dt>ターゲット</dt>
            <dd>${work.target}</dd>
          </div>
          <div>
            <dt>工夫した点</dt>
            <dd>${work.points}</dd>
          </div>
          <div>
            <dt>使用ツール</dt>
            <dd>${work.tools}</dd>
          </div>
        </dl>
        ${
          work.link
            ? `<a class="text-button" href="${work.link}">LPを開く</a>`
            : ""
        }
      </div>
    </section>
    ${
      work.gallery
        ? `<section class="detail-gallery" aria-label="${work.title}の画像一覧">
            <h2>Images</h2>
            <div class="gallery-grid">
              ${work.gallery
                .map(
                  (image, index) => `
                    <figure>
                      <img src="${image}" alt="${work.title} 画像${index + 1}" loading="lazy" />
                    </figure>
                  `
                )
                .join("")}
            </div>
          </section>`
        : ""
    }
  `;
}

renderWorksGrid();
renderWorkDetail();
