<script setup lang="ts">
import LTTaxonomyArchive from '../../../src/theme/components/LTTaxonomyArchive.vue'
import { data as posts } from '../posts.data'
</script>

# Tags

*See also: [categories](/categories/) or [posts](/posts).*

<LTTaxonomyArchive :posts="posts" kind="tags" />
