const sounds = {
    click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', // Pop
    success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3', // Ding
    error: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', // Error
    levelup: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3' // Win
}

export const playSound = (type: keyof typeof sounds) => {
    try {
        const audio = new Audio(sounds[type])
        audio.volume = 0.5
        audio.play().catch(e => console.warn('Audio play failed', e))
    } catch (e) {
        console.warn('Audio not supported')
    }
}
