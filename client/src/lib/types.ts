export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue: string; // Conference or Journal
  year: number;
  abstract: string;
  tags: string[];
  readStatus: 'unread' | 'reading' | 'read';
  notes?: string;
  link?: string;
  addedAt: string;
}

export const MOCK_PAPERS: Paper[] = [
  {
    id: '1',
    title: 'Attention Is All You Need',
    authors: ['Ashish Vaswani', 'Noam Shazeer', 'Niki Parmar', 'Jakob Uszkoreit', 'Llion Jones', 'Aidan N. Gomez', 'Lukasz Kaiser', 'Illia Polosukhin'],
    venue: 'NIPS',
    year: 2017,
    abstract: 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and the decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.',
    tags: ['NLP', 'Transformer', 'Deep Learning'],
    readStatus: 'read',
    notes: 'The paper that introduced the Transformer architecture. Key concept is self-attention.',
    link: 'https://arxiv.org/abs/1706.03762',
    addedAt: '2023-10-01T10:00:00Z'
  },
  {
    id: '2',
    title: 'Deep Residual Learning for Image Recognition',
    authors: ['Kaiming He', 'Xiangyu Zhang', 'Shaoqing Ren', 'Jian Sun'],
    venue: 'CVPR',
    year: 2016,
    abstract: 'Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs, instead of learning unreferenced functions.',
    tags: ['CV', 'ResNet', 'Deep Learning'],
    readStatus: 'read',
    notes: 'Introduced skip connections (residual connections) to solve the vanishing gradient problem in deep networks.',
    link: 'https://arxiv.org/abs/1512.03385',
    addedAt: '2023-10-05T14:30:00Z'
  },
  {
    id: '3',
    title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
    authors: ['Jacob Devlin', 'Ming-Wei Chang', 'Kenton Lee', 'Kristina Toutanova'],
    venue: 'NAACL',
    year: 2019,
    abstract: 'We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers. Unlike recent language representation models, BERT is designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.',
    tags: ['NLP', 'BERT', 'Transfer Learning'],
    readStatus: 'reading',
    link: 'https://arxiv.org/abs/1810.04805',
    addedAt: '2023-10-10T09:15:00Z'
  },
  {
    id: '4',
    title: 'Playing Atari with Deep Reinforcement Learning',
    authors: ['Volodymyr Mnih', 'Koray Kavukcuoglu', 'David Silver', 'Alex Graves', 'Ioannis Antonoglou', 'Daan Wierstra', 'Martin Riedmiller'],
    venue: 'NIPS Workshop',
    year: 2013,
    abstract: 'We present the first deep learning model to successfully learn control policies directly from high-dimensional sensory input using reinforcement learning. The model is a convolutional neural network, trained with a variant of Q-learning, whose input is raw pixels and whose output is a value function estimating future rewards.',
    tags: ['RL', 'DQN', 'Deep Learning'],
    readStatus: 'unread',
    link: 'https://arxiv.org/abs/1312.5602',
    addedAt: '2023-10-15T16:45:00Z'
  },
  {
    id: '5',
    title: 'Generative Adversarial Nets',
    authors: ['Ian Goodfellow', 'Jean Pouget-Abadie', 'Mehdi Mirza', 'Bing Xu', 'David Warde-Farley', 'Sherjil Ozair', 'Aaron Courville', 'Yoshua Bengio'],
    venue: 'NIPS',
    year: 2014,
    abstract: 'We propose a new framework for estimating generative models via an adversarial process, in which we simultaneously train two models: a generative model G that captures the data distribution, and a discriminative model D that estimates the probability that a sample came from the training data rather than G.',
    tags: ['GAN', 'Generative Models', 'Deep Learning'],
    readStatus: 'read',
    notes: 'The birth of GANs. Minimax game between Generator and Discriminator.',
    link: 'https://arxiv.org/abs/1406.2661',
    addedAt: '2023-10-20T11:20:00Z'
  }
];
