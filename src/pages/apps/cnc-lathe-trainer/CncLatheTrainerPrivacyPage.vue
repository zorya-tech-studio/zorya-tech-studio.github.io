<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/cnc-lathe-trainer/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('cncLatheTrainer.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('cncLatheTrainer.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('cncLatheTrainer.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('cncLatheTrainer.name') }} — {{ t('cncLatheTrainer.subtitle') }}</p>
    <p class="updated-date">{{ t('cncLatheTrainer.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('cncLatheTrainer.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('cncLatheTrainer.privacy.summary_b1') }}</li>
        <li>{{ t('cncLatheTrainer.privacy.summary_b2') }}</li>
        <li>{{ t('cncLatheTrainer.privacy.summary_b3') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.purchase_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.purchase_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('cncLatheTrainer.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('cncLatheTrainer.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('cncLatheTrainer.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
