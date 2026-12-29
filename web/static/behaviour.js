/* What the parts do. Once, at the end of a page. Finds its parts by role and class; every part works without it as far as HTML goes.
   Listens on the document, after the element's own scripts, and steps back when one of them already did the work. */
(function () {
  'use strict'
  if (window.Yokoten) return
  window.Yokoten = { version: '2.0' }
  /* Loaded in the head? Then wait until the page is there. */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()

  function start () {
  var page = document, root = page.documentElement
  function all(selector, from) { return Array.from((from || page).querySelectorAll(selector)) }
  function byHash(hash) { try { return hash.length > 1 ? page.getElementById(decodeURIComponent(hash.slice(1))) : null } catch (error) { return null } }
  function near(event, selector) { return event.target.closest ? event.target.closest(selector) : null }
  var store = {
    get: function (name) { try { return localStorage.getItem(name) } catch (error) { return null } },
    /* false in a private window or when it is full: the page still works */
    set: function (name, value) { try { localStorage.setItem(name, value); return true } catch (error) { return false } },
    works: function () { if (!store.set('yokoten:test', '1')) return false; localStorage.removeItem('yokoten:test'); return true }
  }

  /* One line that a screen reader reads out: "Copied". */
  var line = page.createElement('p')
  line.className = 'visually-hidden'
  line.setAttribute('role', 'status')
  line.style.top = '0' /* at the end of the page it would make a full-height workspace 1px higher */
  page.body.appendChild(line)
  function say(words) { line.textContent = ''; setTimeout(function () { line.textContent = words }, 50) }

  /* Small menus made of details: Esc, a press outside, or Tab past the end closes them. */
  var MENU = 'details.lang-menu, details.project-menu'
  function openMenus() { return all(MENU).filter(function (menu) { return menu.open && !menu.closest('[data-still]') }) }
  page.addEventListener('pointerdown', function (event) {
    openMenus().forEach(function (menu) { if (!menu.contains(event.target)) menu.open = false })
  })
  page.addEventListener('focusout', function (event) {
    var menu = near(event, MENU)
    if (menu && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
  })

  /* Light and dark. The page's head sets the kept choice before the first paint; here it only changes. */
  function isDark() { return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches }
  function showTheme() { all('.theme').forEach(function (button) { button.setAttribute('aria-pressed', isDark()) }) }
  showTheme()

  /* Windows over the page: menu and search. The browser keeps focus inside and gives it back. */
  function showSearch() {
    var search = page.querySelector('dialog.search-window'), menu = page.querySelector('dialog.drawer:not([data-still])')
    if (!search) return false
    if (menu && menu.open) menu.close()
    if (!search.open) search.showModal()
    var box = search.querySelector('[role=combobox]')
    box.focus(); box.select(); mark(search)
    return true
  }
  function showMenu() {
    var menu = page.querySelector('dialog.drawer:not([data-still])')
    if (menu && !menu.open) menu.showModal()
  }

  /* Search: focus stays in the box; the chosen line is named to it, the first one too. */
  function lines(win) { return all('[role=option]', win) }
  function mark(win, step) {
    var box = win.querySelector('[role=combobox]'), options = lines(win)
    if (!box) return
    options.forEach(function (option, i) { option.id = (box.getAttribute('aria-controls') || 'search') + '-line-' + i; option.tabIndex = -1 })
    var at = options.findIndex(function (option) { return option.getAttribute('aria-selected') === 'true' })
    if (step && options.length) at = at < 0 ? (step > 0 ? 0 : options.length - 1) : (at + step + options.length) % options.length
    else if (at < 0 && box.value && options.length) at = 0
    options.forEach(function (option, i) { if (option.getAttribute('aria-selected') !== String(i === at)) option.setAttribute('aria-selected', i === at) })
    if (at < 0) return box.removeAttribute('aria-activedescendant')
    box.setAttribute('aria-activedescendant', options[at].id)
    if (step) options[at].scrollIntoView({ block: 'nearest' })
  }
  /* the command key has its own sign */
  if (/^(Mac|iP)/.test(navigator.platform || '')) all('.search-keys .key-cap').forEach(function (cap) { if (cap.textContent === 'Ctrl') cap.textContent = '⌘' })
  all('dialog.search-window').forEach(function (win) {
    var body = win.querySelector('.search-body')
    if (win.dataset.ready || !body) return
    win.dataset.ready = ''
    mark(win)
    new MutationObserver(function () { mark(win) }).observe(body, { childList: true, subtree: true })
  })

  /* Tabs */
  function chooseTab(tab) {
    all('[role=tab]', tab.closest('[role=tablist]')).forEach(function (other) {
      var isChosen = other === tab, panel = page.getElementById(other.getAttribute('aria-controls'))
      other.setAttribute('aria-selected', isChosen)
      other.tabIndex = isChosen ? 0 : -1
      if (panel) panel.hidden = !isChosen
    })
  }
  function moveTab(event, tab) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
    var tabs = all('[role=tab]:not(:disabled)', tab.closest('[role=tablist]'))
    var isStacked = tabs.length > 1 && tabs[0].offsetTop !== tabs[1].offsetTop
    var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key] || (isStacked && { ArrowDown: 1, ArrowUp: -1 }[event.key]) || 0
    var next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[tabs.length - 1] : step ? tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length] : null
    if (!next) return
    event.preventDefault(); chooseTab(next); next.focus()
  }

  /* Copy: data-copy names what is copied (empty: the nearest text block), data-copy-url the address of a file whose text is copied,
     such as the Markdown copy of a page; data-done and data-fail hold the words after it. */
  var TICK = 'M5 12.5l4.5 4.5L19 7.5'
  function copy(button) {
    var url = button.dataset.copyUrl
    var from = button.dataset.copy ? page.querySelector(button.dataset.copy) : url ? null : (button.closest('.code, .form-sheet') || button.parentNode).querySelector('pre')
    var word = button.querySelector('span') || button.lastChild, icon = button.querySelector('.icon path')
    if ((!from && !url) || !word || 'ready' in button.dataset) return
    var before = word.textContent, drawn = icon && icon.getAttribute('d')
    function tell(words, isDone) {
      button.dataset.ready = ''
      word.textContent = words
      if (icon && isDone) icon.setAttribute('d', TICK)
      say(words)
      setTimeout(function () { word.textContent = before; if (icon) icon.setAttribute('d', drawn); delete button.dataset.ready }, 2000)
    }
    function failed() {
      if (from) {
        /* the text is marked, so it has to be in sight: its tab first, then its fold */
        var panel = from.closest('[role=tabpanel]'), fold = from.closest('details')
        if (panel && panel.hidden) chooseTab(page.querySelector('[role=tab][aria-controls="' + panel.id + '"]'))
        if (fold) fold.open = true
        getSelection().selectAllChildren(from)
      }
      tell(button.dataset.fail || before, false)
    }
    if (!navigator.clipboard) return failed()
    var text = url
      ? fetch(url).then(function (answer) { if (!answer.ok) throw answer; return answer.text() })
      : Promise.resolve('value' in from ? from.value : from.textContent)
    /* Safari forgets the press while a file loads, unless it gets the promise itself */
    var sent = url && window.ClipboardItem
      ? navigator.clipboard.write([new ClipboardItem({ 'text/plain': text.then(function (words) { return new Blob([words], { type: 'text/plain' }) }) })])
      : text.then(function (words) { return navigator.clipboard.writeText(words) })
    sent.then(function () { tell(button.dataset.done || before, true) }, failed)
  }

  /* Checks and values stay in this browser, for this page. */
  function nameOf(input) { return 'yokoten:keep:' + location.pathname + ':' + input.id }
  /* the checks that count: not the switch "Doesn't apply", and nothing in a group where it is on */
  function isSkipped(list) { var skip = list.querySelector('input[data-skip]'); return !!skip && skip.checked }
  function checksOf(list) { return isSkipped(list) ? [] : all('input[type=checkbox]:not([data-skip])', list) }
  function write(place, boxes, isOut) {
    if (!place) return
    if (!place.dataset.words) place.dataset.words = place.textContent
    var done = boxes.filter(function (box) { return box.checked }).length
    var words = isOut && place.dataset.skipped ? place.dataset.skipped
      : done === boxes.length && place.dataset.all ? place.dataset.all
        : place.dataset.words.replace(/\d+(\D+)\d+/, function (words, between) { return done + between + boxes.length })
    if (place.textContent !== words) place.textContent = words
  }
  function count(list) {
    var isOut = isSkipped(list)
    all('ul input', list).forEach(function (input) { input.disabled = isOut })
    write(list.querySelector('.checklist-count'), checksOf(list), isOut)
    all('.checklist-total').forEach(function (place) { write(place, [].concat.apply([], all('.checklist', place.closest('[lang]') || page).map(checksOf)), false) })
  }
  /* the browser says no to saving: the line that promises it says so instead */
  function notSaved() {
    var place = page.querySelector('.checklist-rule [data-fail]')
    if (!place || place.getAttribute('role') === 'alert') return
    place.setAttribute('role', 'alert')
    place.textContent = place.dataset.fail
  }
  all('.checklist').forEach(function (list) {
    all('input[id]', list).forEach(function (input) {
      var kept = store.get(nameOf(input))
      if (kept === null) return
      if (input.type === 'checkbox') input.checked = kept === '1'
      else input.value = kept
    })
    count(list)
  })
  if (page.querySelector('.checklist input[id]') && !store.works()) notSaved()
  page.addEventListener('input', function (event) {
    var input = event.target, list = near(event, '.checklist')
    if (!list) return
    if (input.id && !store.set(nameOf(input), input.type === 'checkbox' ? (input.checked ? '1' : '0') : input.value)) notSaved()
    count(list)
  })

  /* A row or a part that a button opens. What the button said before the press is kept, so that a second script on the same button does no harm. */
  var before = {}
  page.addEventListener('click', function (event) {
    var button = near(event, 'button[aria-expanded][aria-controls]')
    before = { theme: isDark(), open: button && button.getAttribute('aria-expanded') }
  }, true)
  function openPart(button) {
    var parts = button.getAttribute('aria-controls').split(/\s+/).map(function (id) { return page.getElementById(id) }).filter(Boolean)
    var isOpen = button.getAttribute('aria-expanded') === 'true'
    if (!parts.length || (before.open && before.open !== String(isOpen))) return
    button.setAttribute('aria-expanded', !isOpen)
    parts.forEach(function (part) { part.hidden = isOpen })
    nameAll(button.closest('table'))
  }
  /* "Open all rows" stands over a wide table: it opens what is closed, and once all are open it closes them. data-other holds its second name. */
  function rowsOf(table) { return all('.row-open', table).filter(function (button) { return page.getElementById(button.getAttribute('aria-controls')) }) }
  function isShut(button) { return button.getAttribute('aria-expanded') !== 'true' }
  function tableOf(button) { return button.closest('.table-top').parentNode.querySelector('table') }
  function openAll(button) {
    var rows = rowsOf(tableOf(button)), shut = rows.filter(isShut)
    ;(shut.length ? shut : rows).forEach(openPart)
  }
  function nameAll(table) {
    all('.table-top [data-open=rows]').forEach(function (button) {
      if (tableOf(button) !== table || !button.dataset.other) return
      if (!button.dataset.words) button.dataset.words = button.textContent
      button.textContent = rowsOf(table).some(isShut) ? button.dataset.words : button.dataset.other
    })
  }

  /* where the press began: marking words in the search box and letting go outside is not a press outside */
  var pressed = null
  page.addEventListener('pointerdown', function (event) { pressed = event.target })

  page.addEventListener('click', function (event) {
    var hit
    if ((hit = near(event, '.theme'))) {
      if (isDark() === before.theme) root.dataset.theme = before.theme ? 'light' : 'dark'
      store.set('yokoten:theme', root.dataset.theme); return showTheme()
    }
    if (near(event, '.find, .drawer-places button, [data-open=search]')) return showSearch()
    if (near(event, '.open-menu')) return showMenu()
    /* a link to a place on this page: the window closes, so that the place is in sight */
    if ((hit = near(event, 'dialog:not([data-still]) a[href]')) && hit.hash && hit.pathname === location.pathname) hit.closest('dialog').close()
    var win = near(event, 'dialog.drawer:not([data-still]), dialog.search-window')
    if (win && ((event.target === win && pressed === win) || near(event, '.drawer-head button, .search-box button'))) return win.close()
    if ((hit = near(event, '[role=tab]:not(:disabled)'))) return chooseTab(hit)
    if ((hit = near(event, 'button[data-copy], button[data-copy-url]'))) return copy(hit)
    if ((hit = near(event, '.table-top [data-open=rows]'))) return openAll(hit)
    if ((hit = near(event, 'button[aria-expanded][aria-controls]'))) return openPart(hit)
    /* the whole row opens, but not when someone marks its words */
    if ((hit = near(event, 'tr.opens')) && !near(event, 'a, button, input, label') && getSelection().isCollapsed) {
      var opener = hit.querySelector('button[aria-expanded][aria-controls]') || hit.querySelector('th a[href], td a[href]')
      return opener && opener.click()
    }
    /* states of the recorder, without recording */
    if ((hit = near(event, '.recorder [data-to]'))) {
      var now = hit.closest('.recorder'), next = now.parentNode.querySelector('.recorder[data-state="' + hit.dataset.to + '"]')
      if (next && next !== now) { now.hidden = true; next.hidden = false; (next.querySelector('button') || next).focus() }
      return
    }
    /* contents in one line: closes, so that the heading is in sight */
    if ((hit = near(event, '.toc-line li a'))) hit.closest('details').open = false
  })

  page.addEventListener('keydown', function (event) {
    if (event.isComposing || event.keyCode === 229) return /* choosing characters with an input method; old Safari says it only with 229 */
    var isSearch = (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k'
    if (isSearch && showSearch()) return event.preventDefault()
    /* some browsers only empty a search box on the first Esc: here it closes the window at once, as the key's label says */
    var searching = event.key === 'Escape' && near(event, 'dialog.search-window[open]')
    if (searching) { event.preventDefault(); return searching.close() }
    if (event.key === 'Escape') return openMenus().forEach(function (menu) { menu.open = false; menu.querySelector('summary').focus() })
    var box = near(event, '.search-window [role=combobox]'), tab = near(event, '[role=tab]')
    if (tab) return moveTab(event, tab)
    if (!box || event.defaultPrevented) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); mark(box.closest('.search-window'), event.key === 'ArrowDown' ? 1 : -1) }
    if (event.key === 'Enter') {
      var chosen = box.closest('.search-window').querySelector('[role=option][aria-selected=true]')
      if (chosen) { event.preventDefault(); chosen.click() }
    }
  })

  /* The heading you are at, in the contents list. It never moves focus. */
  var links = all('.toc a[href^="#"]').filter(function (link) { return byHash(link.hash) })
  if (links.length) {
    var isWaiting = false
    var follow = function () {
      isWaiting = false
      var edge = parseFloat(getComputedStyle(root).scrollPaddingTop) + 12 || 84, now = links[0]
      links.forEach(function (link) { if (byHash(link.hash).getBoundingClientRect().top <= edge) now = link })
      links.forEach(function (link) { if (link === now) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current') })
    }
    addEventListener('scroll', function () { if (!isWaiting) { isWaiting = true; requestAnimationFrame(follow) } }, { passive: true })
    follow()
  }

  /* The header is black as long as the dark first screen lies under it. */
  var first = page.querySelector('.home-first'), head = page.querySelector('.site-head')
  if (first && head && window.IntersectionObserver) new IntersectionObserver(function (seen) {
    head.classList.toggle('on-black', seen[seen.length - 1].isIntersecting)
  }, { rootMargin: '-64px 0px 0px' }).observe(first)

  /* What you just heard: one answer at a time. On a computer it stands beside the list, so one is always open;
     on a phone it stands under its line, and a second press closes it. The address follows, so an answer can be sent to someone. */
  var cases = all('.case')
  if (cases.length) {
    var narrow = matchMedia('(max-width: 767px)')
    cases.forEach(function (one) { one.querySelector('.case-line').setAttribute('aria-controls', one.id + '-answer') })
    page.querySelector('.cases').classList.add('is-live') /* from here on the class decides, not the address: replaceState does not move :target */
    var openCase = function (chosen) {
      var shown = chosen || (narrow.matches ? null : cases[0])
      cases.forEach(function (one) { one.classList.toggle('is-open', one === shown); one.querySelector('.case-line').setAttribute('aria-expanded', one === shown) })
    }
    var caseInAddress = function () { var target = byHash(location.hash); return target && target.classList.contains('case') ? target : null }
    page.addEventListener('click', function (event) {
      var line = near(event, '.case-line')
      if (!line || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return
      event.preventDefault()
      var one = line.closest('.case'), isClosing = narrow.matches && one.classList.contains('is-open'), was = line.getBoundingClientRect().top
      openCase(isClosing ? null : one)
      scrollBy(0, line.getBoundingClientRect().top - was) /* the answer above it closed: the line stays under the finger */
      if (narrow.matches && !isClosing && one.querySelector('.case-do').getBoundingClientRect().bottom > innerHeight) line.scrollIntoView() /* the first step would open below the screen */
      history.replaceState(null, '', isClosing ? location.pathname + location.search : '#' + one.id)
    })
    narrow.addEventListener('change', function () { openCase(cases.find(function (one) { return one.classList.contains('is-open') })) })
    addEventListener('hashchange', function () { if (caseInAddress()) openCase(caseInAddress()) })
    openCase(caseInAddress())
  }

  /* A link to something inside a folded part opens it, and goes there: some browsers have given up by then. */
  function openTarget() {
    var target = byHash(location.hash), isOpened = false
    for (var part = target && target.closest('details'); part; part = part.parentNode.closest('details')) if (!part.open) part.open = isOpened = true
    if (isOpened) target.scrollIntoView()
  }
  addEventListener('hashchange', openTarget)
  openTarget()

  /* On paper every folded part stands open, in browsers that don't do it by style too. */
  addEventListener('beforeprint', function () { all('details.fold:not([open])').forEach(function (fold) { fold.open = true; fold.dataset.printed = '' }) })
  addEventListener('afterprint', function () { all('details.fold[data-printed]').forEach(function (fold) { fold.open = false; delete fold.dataset.printed }) })
}
})()
