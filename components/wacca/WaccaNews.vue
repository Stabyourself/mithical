<template>
  <div class="news-post">
    <div class="news-title-bar">
      <div class="news-title-segment">
        <div class="news-title" v-html="renderedTitle"></div>
      </div>
      <div class="news-date-segment">
        <div class="news-date">{{ formattedDate }}</div>
      </div>
    </div>

    <div class="news-card">
      <div class="news-content" :class="{ 'is-expanded': expanded }">
        <div class="news-body-mask" :class="{ 'is-expanded': expanded }">
          <Collapse
            :when="expanded"
            :baseHeight="peekHeight"
            class="news-body-collapse"
          >
            <div
              class="news-body"
              v-html="renderedBody"
              @click="onBodyClick"
            ></div>
          </Collapse>
        </div>
      </div>

      <div class="news-toggle" v-ripple @click="expanded = !expanded">
        <span>{{ expanded ? "Show less" : "Read more" }}</span>
        <v-icon size="small">{{
          expanded ? "mdi-chevron-up" : "mdi-chevron-down"
        }}</v-icon>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
$news-padding-x: 24px;
$news-padding-y: 14px;

.news-post {
  position: relative;
}

.news-card {
  position: relative;
  z-index: 1;
  background: rgb(var(--v-theme-box-glass));
  backdrop-filter: blur(8px);
  color: white;
  overflow: hidden;
  border-radius: 0 0 12px 12px;
}

.news-content {
  padding: $news-padding-y $news-padding-x;
  padding-bottom: $news-padding-y;
  transition: padding-bottom 300ms linear;

  &.is-expanded {
    padding-bottom: $news-padding-y * 1.5;
  }
}

// Outlined on OLED, see plugins/vuetify.ts
.news-card {
  border: var(--v-box-border);
  border-top: none;
}

.news-title-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: stretch;
  gap: 3px;
  margin: 0 -25px;
  color: white;
  text-shadow: 0px 0px 4px rgba(0, 0, 0, 0.8);
}

.news-title-segment,
.news-date-segment {
  position: relative;
  display: flex;
  align-items: center;
  padding: 6px 28px;
}

.news-date-segment {
  padding: 6px 20px;
}

.news-title-segment:after,
.news-date-segment:after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: v-bind(accentColor);
  transform: skew(-20deg);
  z-index: -1;
}

.news-title-segment {
  flex: 1 1 auto;
  min-width: 0;
  text-align: center;
}

.news-date-segment {
  flex: 0 0 auto;
}

// on phones the date gets its own bar below the title
@media (max-width: 600px) {
  .news-title-bar {
    flex-direction: column;
  }

  .news-date-segment {
    justify-content: center;
    padding: 2px 20px;
  }
}

.news-title {
  min-width: 0;
  font-size: 1.4rem;
  font-weight: 700;
  width: 100%;

  :deep(p) {
    margin: 0;
  }
}

.news-date {
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.85;
  white-space: nowrap;
  text-shadow: 0px 0px 4px rgba(0, 0, 0, 1);
}

.news-body-mask {
  position: relative;
  transition:
    mask-image 300ms linear,
    -webkit-mask-image 300ms linear;
  mask-image: linear-gradient(
    to bottom,
    black calc(100% - 40px),
    black calc(100% - 40px),
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to bottom,
    black calc(100% - 40px),
    black calc(100% - 40px),
    transparent 100%
  );

  &.is-expanded {
    mask-image: linear-gradient(
      to bottom,
      black 100%,
      black 100%,
      transparent 100%
    );
    -webkit-mask-image: linear-gradient(
      to bottom,
      black 100%,
      black 100%,
      transparent 100%
    );
  }
}

.news-body {
  line-height: 1.5;
  font-weight: 300;

  :deep(p) {
    margin: 0 0 10px;
  }

  :deep(p:last-child) {
    margin-bottom: 0;
  }

  :deep(a) {
    color: v-bind(accentColor);
  }

  :deep(ul),
  :deep(ol) {
    margin: 0 0 10px;
    padding-left: 1.3em;
  }

  :deep(ul:last-child),
  :deep(ol:last-child) {
    margin-bottom: 0;
  }

  :deep(h1),
  :deep(h2),
  :deep(h3) {
    margin: 0 0 8px;
    font-weight: 700;
  }

  :deep(h1) {
    font-size: 1.3rem;
  }

  :deep(h2) {
    font-size: 1.15rem;
  }

  :deep(h3) {
    font-size: 1rem;
  }

  :deep(img) {
    max-width: 100%;
    border-radius: 8px;
  }

  :deep(.news-lightbox-link) {
    display: block;
    width: fit-content;
    margin: 4px 0 10px;
    cursor: zoom-in;
  }

  :deep(blockquote) {
    margin: 0 0 10px;
    padding: 4px 14px;
    border-left: 3px solid v-bind(accentColor);
    opacity: 0.85;
    font-style: italic;
  }

  :deep(code) {
    background: rgba(0, 0, 0, 0.3);
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 0.9em;
  }

  :deep(.news-extra-small) {
    display: block;
    font-size: 0.67em;
    line-height: 1.5;
  }

  :deep(hr) {
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    margin: 10px 0;
  }

  :deep(table) {
    border-collapse: collapse;
    margin: 0 0 10px;
    width: 100%;
  }

  :deep(th),
  :deep(td) {
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 4px 10px;
    text-align: left;
  }

  :deep(th) {
    background: rgba(0, 0, 0, 0.2);
  }
}

.news-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translateX(-50%);
  width: fit-content;
  padding: 6px 16px;
  font-size: 0.85rem;
  font-weight: 600;
  background: v-bind(accentColor);
  color: white;
  cursor: pointer;
  user-select: none;
  border-radius: 8px 8px 0 0;

  &:hover {
    opacity: 0.8;
  }
}
</style>

<script setup>
import { Collapse } from "vue-collapsed";
import { marked } from "marked";
import GLightbox from "glightbox";

const props = defineProps({
  title: { type: String, required: true },
  date: { type: [String, Date], required: true },
  body: { type: String, required: true },
  peekHeight: { type: Number, default: 80 },
  accentColor: { type: String, default: "rgb(var(--v-theme-difficulty-1))" }
});

const { accentColor } = toRefs(props);

const expanded = ref(false);

// Scopes each post's images to their own GLightbox gallery, so
// prev/next inside the lightbox cycles through that post's images only.
const galleryId = `news-${Math.random().toString(36).slice(2, 10)}`;
const lightboxClass = `glightbox-${galleryId}`;

const renderedTitle = computed(() => marked.parseInline(props.title));

const renderedBody = computed(() => {
  const container = document.createElement("div");
  container.innerHTML = marked.parse(props.body);

  container.querySelectorAll("img").forEach((img) => {
    const link = document.createElement("a");
    link.href = img.getAttribute("src");
    link.className = `news-lightbox-link ${lightboxClass}`;
    link.dataset.gallery = galleryId;

    img.replaceWith(link);
    link.appendChild(img);
  });

  return container.innerHTML;
});

const formattedDate = computed(() => {
  return new Date(props.date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
});

// v-html links are plain <a> tags, so route internal ones through the router
// to avoid a full page reload.
function onBodyClick(e) {
  const a = e.target.closest("a");
  const href = a?.getAttribute("href");
  if (!href?.startsWith("/") || a.classList.contains("news-lightbox-link")) {
    return;
  }
  e.preventDefault();
  navigateTo(href);
}

let lightbox;

function initLightbox() {
  lightbox?.destroy();
  lightbox = GLightbox({
    selector: `.${lightboxClass}`,
    loop: true
  });
}

onMounted(initLightbox);
watch(renderedBody, () => nextTick(initLightbox));
onBeforeUnmount(() => lightbox?.destroy());
</script>
