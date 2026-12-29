// Shows the optional "referral-detail" text field on /free-training/ only when the
// chosen "How did you hear about this workshop?" option has a data-specify-label
// (agency, support organization, Other). The label and placeholder come from that option.

document.addEventListener('DOMContentLoaded', function () {
    const referral = document.getElementById('referral');
    const wrap = document.getElementById('referral-detail-wrap');
    const label = document.getElementById('referral-detail-label');
    const input = document.getElementById('referral-detail');
    if (!referral || !wrap || !label || !input) return;

    function update() {
        const option = referral.options[referral.selectedIndex];
        const specifyLabel = option && option.dataset.specifyLabel;

        if (specifyLabel) {
            label.textContent = specifyLabel;
            input.placeholder = option.dataset.specifyPlaceholder || '';
            wrap.hidden = false;
        } else {
            wrap.hidden = true;
            // don't submit text typed for an option that is no longer selected
            input.value = '';
        }
    }

    referral.addEventListener('change', update);
    // covers a browser restoring the previous selection on back/refresh
    update();
});
