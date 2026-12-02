<template>
  <header class="app-header">
    <button class="app-header__menu" type="button" aria-label="Menu"><img src="/assets/dash/menu.svg" alt="" /></button>
    <div class="app-header__logo">
      <img src="/assets/dash/logo-white.svg" alt="Doxis" />
      <span>webCube</span>
    </div>

    <div class="app-header__search" aria-hidden="true">
      <img src="/assets/dash/search-white.svg" alt="" />
      <span>Search</span>
    </div>

    <div class="app-header__right">
      <button class="ask-doxi" type="button">
        <span class="doxi-icon">
          <span class="doxi-icon__a">
            <img src="/assets/dash/doxi-a.svg" alt="" />
            <span class="doxi-icon__b"><img src="/assets/dash/doxi-b.svg" alt="" /></span>
          </span>
        </span>
        <span class="ask-doxi__label">Ask Doxi</span>
      </button>
      <button class="app-header__help" type="button" aria-label="Help"><img src="/assets/dash/help.svg" alt="" /></button>
      <img class="avatar" src="/assets/dash/avatar.png" alt="" />
    </div>
  </header>
</template>
