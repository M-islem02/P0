function stars(count) {
  return "*".repeat(count) + "-".repeat(Math.max(0, 3 - count));
}

function violationRows(list) {
  if (!list || list.length === 0) {
    return `<div class="clean-badge">🛡 CLEAN RECORD</div>`;
  }

  return list
    .map(
      (entry) => `
      <article class="violation-row">
        <div>${entry.date}</div>
        <div>${entry.type}</div>
        <span class="tag ${entry.severity}">${entry.severity}</span>
      </article>
    `
    )
    .join("");
}

function profileFields(id, record) {
  return `
    <section>
      <h2 class="title profile-title">${record.name}</h2>
      <p class="item-badge">LICENSE ITEM // ${id}</p>

      <div class="field-grid">
        <div class="field">
          <p class="label">rank</p>
          <p class="value">${record.rank} (${stars(record.stars)})</p>
        </div>
        <div class="field">
          <p class="label">affiliation</p>
          <p class="value">${record.affiliation}</p>
        </div>
        <div class="field">
          <p class="label">origin</p>
          <p class="value">${record.origin}</p>
        </div>
        <div class="field">
          <p class="label">expires</p>
          <p class="value">${record.expires}</p>
        </div>
      </div>

      <h3 class="section-title">Reputation</h3>
      <div class="rep-wrap">
        <div class="rep-meta">
          <span>SYSTEM TRUST</span>
          <strong>${record.reputation}%</strong>
        </div>
        <div class="rep-bar"><div class="rep-fill" style="width:${record.reputation}%"></div></div>
      </div>

      <h3 class="section-title">Violations</h3>
      ${violationRows(record.violations)}
    </section>
  `;
}

function sharedCard(statusClass, statusText, bodyHtml) {
  return `
    <article>
      <header class="status-banner ${statusClass}">${statusText}</header>
      <section class="panel">
        ${bodyHtml}
      </section>
    </article>
  `;
}

function avatarBlock(tag) {
  return `
    <aside class="avatar-card">
      <div class="avatar-ring">${tag}</div>
    </aside>
  `;
}

export function renderInvalid(container, id) {
  container.innerHTML = sharedCard(
    "invalid",
    "INVALID // LICENSE NOT FOUND",
    `
      <div class="profile-grid">
        ${avatarBlock("??")}
        <section>
          <h3 class="section-title">Registry Response</h3>
          <p class="value">No match in hunter database.</p>
          <p class="item-badge">QUERIED ID // ${id}</p>
        </section>
      </div>
    `
  );
}

export function renderVerified(container, id, record) {
  container.innerHTML = sharedCard(
    "verified",
    "VERIFIED // ACCESS GRANTED",
    `<div class="profile-grid">${avatarBlock("HX")}${profileFields(id, record)}</div>`
  );
}

export function renderBanned(container, id, record) {
  container.innerHTML = sharedCard(
    "banned",
    "BANNED // ACCESS DENIED",
    `
      <div class="profile-grid">
        ${avatarBlock("!!")}
        <section>
          <div class="ban-box">
            <p><strong>REASON</strong>: ${record.banReason}</p>
            <p><strong>BAN EXPIRES</strong>: ${record.banExpires}</p>
          </div>
          ${profileFields(id, record)}
        </section>
      </div>
    `
  );
}
