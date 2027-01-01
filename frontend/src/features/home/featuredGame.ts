import { Chess } from 'chess.js'

export const featuredGameNotation =
  'd4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O d5 exd5 Nh4 c6 cxd5 Nxd5 Nf5 Nc7 e4 Bf6 Nd6 Ba6 Re1 Ne8 e5 Nxd6 exf6 Qxf6 Nc3 Nb7 Ne4 Qg6 h4 h6 h5 Qh7 Qg4 Kh8 Bg5 f5 Qf4 Nc5 Be7 Nd3 Qd6 Nxe1 Rxe1 fxe4 Bxe4 Rf5 Bh4 Bc4 g4 Rd5 Bxd5 Bxd5 Re8+ Bg8 Bg3 c5 Qd5 d6 Qxa8 Nd7 Qe4 Nf6 Qxh7+ Kxh7 Re7 Nxg4 Rxa7 Nf6 Bxd6 Be6 Be5 Nd7 Bc3 g6 Bd2 gxh5 a3 Kg6 Bf4 Kf5 Bc7 h4 Ra8 h5 Rh8 Kg6 Rd8 Kf7 f3 Bf5 Bh2 h3 Rh8 Kg6 Re8 Kf7 Re1 Be6 Bc7 b5 Kh2 Kf6 Re3 Ke7 Re4 Kf7 Bd6 Kf6 Kg3 Kf7 Kf2 Bf5 Re1 Kg6 Kg1 c4 Kh2 h4 Be7 Nb6 Bxh4 Na4 Re2 Nc5 Re5 Nb3 Rd5 Be6 Rd6 Kf5 Be1 Ke5 Rb6 Bd7 Kg3 Nc1 Rh6 Kd5 Bc3 Bf5 Rh5 Ke6 Kf2 Nd3+ Kg1 Nf4 Rh6+ Ke7 Kh2 Nd5 Kg3 Be6 Rh5 Ke8 Re5 Kf7 Bd2 Ne7 Bb4 Nd5 Bc3 Ke7 Bd2 Kf6 f4 Ne7 Rxb5 Nf5+ Kh2 Ke7 Ra5 Nh4 Bb4+ Kf7 Rh5 Nf3+ Kg3 Kg6 Rh8 Nd4 Bc3 Nf5+ Kxh3 Bd7 Kh2 Kf7 Rb8 Ke6 Kg1 Bc6 Rb6 Kd5 Kf2 Bd7 Ke1 Ke4 Bd2 Kd5 Rf6 Nd6 Rh6 Nf5 Rh8 Ke4 Rh7 Bc8 Rc7 Ba6 Rc6 Bb5 Rc5 Bd7 Rxc4+ Kd5 Rc7 Kd6 Rc3 Ke6 Rc5 Nd4 Be3 Nf5 Bf2 Nd6 Rc3 Ne4 Rd3'

export type FeaturedPosition = { position: string; moveLabel: string }

export function listFeaturedPositions(): FeaturedPosition[] {
  const chess = new Chess()
  const startingPosition = { position: chess.fen(), moveLabel: 'Starting position' }
  const playedPositions = featuredGameNotation.split(' ').map((notation, moveIndex) => {
    chess.move(notation)
    const moveNumber = Math.floor(moveIndex / 2) + 1
    const separator = moveIndex % 2 === 0 ? '.' : '…'
    return { position: chess.fen(), moveLabel: `${moveNumber}${separator} ${notation}` }
  })
  return [startingPosition, ...playedPositions]
}
