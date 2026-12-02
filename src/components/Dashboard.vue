<script setup>
import Widget from './Widget.vue'

// Static content, matching the Figma home dashboard (no actions).
const favorites = [
  { icon: 'folder', title: 'Dell Optima Services GmbH', sub: 'Rent Agreement e-File', star: true },
  { icon: 'person', title: 'Penn Michael', sub: 'Employee', star: true },
  { icon: 'document', title: 'VW Design', sub: 'Project Document', star: true },
  { icon: 'workspace', title: 'BMW', sub: 'Workspace', star: true },
]
const recent = [
  { icon: 'document', title: 'Driving License', sub: 'KYC Document' },
  { icon: 'workspace', title: 'BMW' },
  { icon: 'person', title: 'Penn Michael', sub: 'Employee' },
  { icon: 'document', title: 'VW Design', sub: 'Project Document' },
]
const searches = ['Search for Penn Michael', 'Search for BMW', 'Search for Contracts', 'Search for Invoice no. 201113']
const tasks = [
  { title: 'BMW lease agreement approval', sub: 'Contract Approval' },
  { title: 'Review of sales contract for Nextverse Suppliers', sub: 'Contract Review' },
  { title: 'Onboarding of Michael Penn', sub: 'Onboarding' },
  { title: 'Dell Optima Services termination of contract', sub: 'Contract Termination' },
]
const tabs = ['Home', 'Contract', 'Contact', 'Human Resource']
</script>

<template>
  <main class="dashboard">
    <nav class="tabs" aria-label="Dashboards">
      <button class="tabs__add" type="button" aria-label="Add dashboard"><img src="/assets/dash/plus.svg" alt="" /></button>
      <button v-for="(t, i) in tabs" :key="t" class="tabs__tab" :class="{ 'is-active': i === 0 }" type="button">{{ t }}</button>
    </nav>

    <div class="widgets">
      <div class="col col--a">
        <Widget title="Favorites" footer="Show more">
          <div v-for="f in favorites" :key="f.title" class="item">
            <img class="item__icon" :src="`/assets/dash/${f.icon}.svg`" alt="" />
            <div class="item__text">
              <div class="item__row"><b>{{ f.title }}</b><img v-if="f.star" class="item__star" src="/assets/dash/star.svg" alt="" /></div>
              <small>{{ f.sub }}</small>
            </div>
          </div>
        </Widget>
        <Widget title="Recent Searches" class="widget--grow">
          <div v-for="s in searches" :key="s" class="item item--single">
            <img class="item__icon" src="/assets/dash/folder-search.svg" alt="" />
            <b>{{ s }}</b>
          </div>
        </Widget>
      </div>

      <div class="col col--b">
        <Widget title="Recent" footer="Show more">
          <div v-for="r in recent" :key="r.title" class="item">
            <img class="item__icon" :src="r.title === 'Driving License' ? '/assets/icons/doc-pdf.svg' : `/assets/dash/${r.icon}.svg`" alt="" />
            <div class="item__text">
              <div class="item__row"><b>{{ r.title }}</b></div>
              <small v-if="r.sub">{{ r.sub }}</small>
            </div>
          </div>
        </Widget>
        <div class="quick">
          <img class="item__icon" src="/assets/dash/document-hr.svg" alt="" />
          <span>Create HR Document</span>
          <img class="quick__plus" src="/assets/dash/plus-circle.svg" alt="" />
        </div>
        <div class="quick quick--tall">
          <div class="quick__head">
            <img class="item__icon" src="/assets/dash/workspace.svg" alt="" />
            <span>Create Contract</span>
            <img class="quick__plus" src="/assets/dash/plus-circle.svg" alt="" />
          </div>
          <div class="dropzone">
            <span class="dropzone__icon"><i></i><i></i></span>
            <p>Drag and drop the Document</p>
            <em>OR</em>
            <span class="dropzone__browse">Browse</span>
          </div>
        </div>
      </div>

      <div class="col col--c">
        <Widget title="Tasks">
          <div v-for="t in tasks" :key="t.title" class="item">
            <img class="item__icon" src="/assets/dash/task.svg" alt="" />
            <div class="item__text">
              <div class="item__row"><b>{{ t.title }}</b><img class="item__attach" src="/assets/dash/attach.svg" alt="" /></div>
              <div class="item__row item__row--meta"><small>{{ t.sub }}</small><small class="received">Received on 19.04.2025</small></div>
            </div>
          </div>
        </Widget>
      </div>
    </div>
  </main>
</template>
