<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/command-line-lab/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('commandLineLab.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('commandLineLab.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('commandLineLab.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('commandLineLab.name') }} — {{ t('commandLineLab.subtitle') }}</p>
    <p class="updated-date">{{ t('commandLineLab.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('commandLineLab.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('commandLineLab.privacy.summary_b1') }}</li>
        <li>{{ t('commandLineLab.privacy.summary_b2') }}</li>
        <li>{{ t('commandLineLab.privacy.summary_b3') }}</li>
        <li>{{ t('commandLineLab.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('commandLineLab.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.purchase_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.purchase_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('commandLineLab.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('commandLineLab.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
