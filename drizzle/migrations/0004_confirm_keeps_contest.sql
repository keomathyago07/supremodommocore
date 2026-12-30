CREATE OR REPLACE FUNCTION public.confirmar_aposta_ia(p_aposta_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_aposta RECORD;
  v_user_id UUID;
BEGIN
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Usuário não autenticado';
  END IF;

  SELECT * INTO v_aposta FROM apostas_pendentes
  WHERE id = p_aposta_id AND user_id = v_user_id AND status = 'pendente';

  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;

  INSERT INTO apostas_confirmadas (
    user_id, aposta_pendente_id, loteria, numeros,
    dominancia, precisao, horario_confirmacao, status_verificacao,
    numeros_invertido, colunas_supersete, mes_da_sorte, time_timemania,
    trevos_maismilionaria, tipo_jogo, score_qualidade,
    concurso, data_sorteio_alvo
  ) VALUES (
    v_user_id, v_aposta.id, v_aposta.loteria, v_aposta.numeros,
    v_aposta.dominancia, v_aposta.precisao, NOW(), 'aguardando_sorteio',
    v_aposta.numeros_invertido, v_aposta.colunas_supersete, v_aposta.mes_da_sorte,
    v_aposta.time_timemania, v_aposta.trevos_maismilionaria,
    v_aposta.tipo_jogo, v_aposta.score_qualidade,
    v_aposta.concurso, v_aposta.data_sorteio_alvo
  );

  UPDATE apostas_pendentes SET status = 'confirmada' WHERE id = p_aposta_id;

  INSERT INTO gate_history (
    user_id, lottery, concurso, confidence, numbers, gate_status
  ) VALUES (
    v_user_id, v_aposta.loteria, COALESCE(v_aposta.concurso, 0),
    v_aposta.dominancia, v_aposta.numeros, 'APPROVED'
  );

  RETURN TRUE;
END;
$function$;