# Publish from the root

1. Review Melissa’s draft and all public files. Remove private material before the first commit. Check Google My Maps sharing and sensitive locations separately.
2. For an existing Git repository use GitHub Desktop → File → Add local repository. For an untracked folder use File → New repository, with the current folder name and its parent as Local path. Confirm the resulting path is the folder containing index.html. Alternatively initialize with git init -b main here and add the local repository. Avoid a nested repository.
3. Review changes including .nojekyll, enter a summary and Commit to main. Choose Publish repository. Use a public repository for free public Pages hosting only after privacy review.
4. On GitHub open Settings → Pages → Deploy from a branch. Select main and / (root), then Save.
5. Open the displayed Pages URL after deployment. Check navigation, filters and map access in a signed-out browser. For updates commit to main and Push origin.
