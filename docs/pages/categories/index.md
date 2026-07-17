<script setup lang="ts">
import LTTaxonomyArchive from '../../../src/theme/components/LTTaxonomyArchive.vue'
import { data as posts } from '../posts.data'
</script>

# Categories

*See also: [tags](/tags/) or [posts](/posts).*

<LTTaxonomyArchive :posts="posts" kind="categories" />
