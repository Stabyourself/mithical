<template>
  <WaccaProfileRequired>
    <v-container>
      <div class="d-flex ga-10 justify-center mb-6">
        <v-btn-toggle v-model="activeCategory" shaped mandatory>
          <v-btn
            color="primary"
            v-for="category of categories"
            :key="category.id"
          >
            {{ category.name }}
          </v-btn>
        </v-btn-toggle>

        <v-btn-toggle v-model="toggleOwneds" multiple color="primary">
          <v-btn
            >Owned
            <v-icon>mdi-check</v-icon>
          </v-btn>

          <v-btn
            >Unowned
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-btn-toggle>
      </div>

      <div>
        <div ref="boxItems" class="box-items">
          <div
            v-for="(item, i) in filteredItems"
            :key="item.id"
            class="box-item"
            :data-index="i"
          >
            <WaccaGachaItem
              :kind="categories[activeCategory].id"
              :id="item.id"
              :rarity="0"
              greyunowned
            />
          </div>
        </div>
      </div>
    </v-container>
  </WaccaProfileRequired>
</template>

<style scoped lang="scss">
.gacha-link {
  font-weight: bold;
  text-align: center;
  margin-top: 20px;
  margin-bottom: 20px;
  border-radius: 15px;
  max-width: 750px;
  overflow: hidden;

  background: linear-gradient(90deg, #575afc, #090293);

  position: relative;
  display: inline-block;
  &:after {
    position: absolute;
    content: "";
    display: block;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0);
    transition: background 0.3s;
    z-index: 3;
  }

  &:hover:after {
    background: rgba(255, 255, 255, 0.2);
  }
}

.gacha-link-text {
  margin-left: 150px;
  z-index: 2;
  position: relative;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 1);
  font-weight: 300;
  color: white;
  font-size: 2.5em;
  padding: 23px;
}

.gacha-link-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("/wacca/img/gacha-button-background.webp");
  background-size: auto 100%;
  background-repeat: no-repeat;
  background-position-y: 50%;
  z-index: 1;
}

.box-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
  justify-content: center;
}

.box-item {
  height: 120px;
  width: 150px;
}

.v-btn-toggle {
  flex-wrap: wrap;
  justify-content: center;
}

.v-btn-group--density-default.v-btn-group {
  height: auto;
}

.v-btn-group .v-btn {
  min-height: 40px;
}
</style>

<script setup>
import { delegate } from "tippy.js";
import waccaIcons from "#mithical-data/tables/waccaIcons.js";
import waccaSoundEffects from "#mithical-data/tables/waccaSoundEffects.js";
import waccaTitles from "#mithical-data/tables/waccaTitles.js";
import waccaSymbolColors from "#mithical-data/tables/waccaSymbolColors.js";
import waccaUserPlates from "#mithical-data/tables/waccaUserPlates.js";
import waccaNavigators from "#mithical-data/tables/waccaNavigators";

const categories = [
  {
    name: "Navigators",
    items: waccaNavigators,
    id: 15
  },
  {
    name: "Colors",
    items: waccaSymbolColors,
    id: 10
  },
  {
    name: "Icons",
    items: waccaIcons,
    id: 6
  },
  {
    name: "Sounds",
    items: waccaSoundEffects,
    id: 11
  },
  {
    name: "Plates",
    items: waccaUserPlates,
    id: 16
  },
  {
    name: "Titles",
    items: waccaTitles,
    id: 5
  }
];

definePageMeta({
  middleware: ["auth"]
});

const profile = useState("profile");
const version = useState("version");
const activeCategory = ref(0);
const localized = useLocalized();
const toggleOwneds = ref([0, 1]);

function getTooltip(category, item) {
  const name = localized(item);
  const acquisition = localized(item, "acquisition") || "";

  let out = `<h2>${name}</h2>`;

  if (category.id === 16) {
    out += `<img src="/wacca/img/plates/${item.path}.webp" />`;
  }

  out += `<p>${acquisition}</p>`;

  return out;
}

const filteredItems = computed(() => {
  return categories[activeCategory.value].items.filter((item) => {
    let owned = isOwned(item);
    // hide items depending on version
    if (version.value <= 300) {
      if (item.id >= 400000) {
        return false;
      }
    }
    // secret items stay out of the list until the player has them
    if (item.hideUntilObtained && !owned) {
      return false;
    }
    if (owned && toggleOwneds.value.includes(0)) {
      return true;
    }
    if (!owned && toggleOwneds.value.includes(1)) {
      return true;
    }
    return false;
  });
});

const ownsItem = useOwnedItems();

function isOwned(check_item) {
  return ownsItem(check_item.id);
}

// one tooltip for the whole grid instead of one per item,
// content gets filled in on hover
const boxItems = ref(null);
let tooltips;

// the grid only exists once the profile is loaded
watch(boxItems, (el) => {
  tooltips?.destroy();
  tooltips = null;
  if (!el) return;

  tooltips = delegate(el, {
    target: ".box-item",
    placement: "bottom",
    maxWidth: "none",
    allowHTML: true,
    onShow(instance) {
      const item = filteredItems.value[instance.reference.dataset.index];
      if (!item) return false;
      instance.setContent(getTooltip(categories[activeCategory.value], item));
    }
  });
});

onBeforeUnmount(() => tooltips?.destroy());
</script>
